import torch
import torch.nn as nn
import torch.nn.functional as F
from .attention import Attention

class DecoderWithAttention(nn.Module):
    """
    帶有注意力機制的解碼器
    """
    def __init__(self, attention_dim, embed_dim, decoder_dim, vocab_size, encoder_dim=2048, dropout=0.5, device='cpu'):
        """
        初始化解碼器
        :param attention_dim: 注意力機制的維度
        :param embed_dim: 詞嵌入的維度
        :param decoder_dim: 解碼器RNN的維度
        :param vocab_size: 詞彙表大小
        :param encoder_dim: 編碼器輸出維度
        :param dropout: dropout率
        :param device: 計算設備('cpu'或'cuda')
        """
        super(DecoderWithAttention, self).__init__()
        
        self.encoder_dim = encoder_dim
        self.attention_dim = attention_dim
        self.embed_dim = embed_dim
        self.decoder_dim = decoder_dim
        self.vocab_size = vocab_size
        self.dropout = dropout
        self.device = device
        
        # 注意力機制
        self.attention = Attention(encoder_dim, decoder_dim, attention_dim)
        
        # 詞嵌入層
        self.embedding = nn.Embedding(vocab_size, embed_dim)
        
        # Dropout層
        self.dropout = nn.Dropout(p=dropout)
        
        # 門控循環單元 (GRU) - 可以替換為LSTM
        self.decode_step = nn.LSTMCell(embed_dim + encoder_dim, decoder_dim, bias=True)
        
        # 初始隱藏狀態和記憶單元狀態的線性層
        self.init_h = nn.Linear(encoder_dim, decoder_dim)
        self.init_c = nn.Linear(encoder_dim, decoder_dim)
        
        # 添加 f_beta 層 - 這是一個用於注意力機制的門控機制
        self.f_beta = nn.Linear(decoder_dim, encoder_dim)
        
        # 添加 sigmoid 激活函數
        self.sigmoid = nn.Sigmoid()
        
        # 產生詞彙分佈的線性層
        self.fc = nn.Linear(decoder_dim, vocab_size)
        
        # 激活函數
        self.init_weights()
        
    def init_weights(self):
        """
        初始化權重
        """
        self.embedding.weight.data.uniform_(-0.1, 0.1)
        self.fc.bias.data.fill_(0)
        self.fc.weight.data.uniform_(-0.1, 0.1)
        
    def init_hidden_state(self, encoder_out):
        """
        初始化隱藏狀態
        :param encoder_out: 編碼器輸出
        :return: 隱藏狀態和記憶單元狀態
        """
        # 取編碼器輸出的平均值
        mean_encoder_out = encoder_out.mean(dim=1)
        
        # 投影到解碼器維度
        h = self.init_h(mean_encoder_out)
        c = self.init_c(mean_encoder_out)
        
        return h, c
        
    def forward(self, encoder_out, encoded_captions, caption_lengths):
        """
        前向傳播
        :param encoder_out: 編碼器輸出
        :param encoded_captions: 編碼後的標題
        :param caption_lengths: 標題真實長度
        :return: 預測和解碼過程中的注意力權重
        """
        batch_size = encoder_out.size(0)
        encoder_dim = encoder_out.size(-1)
        vocab_size = self.vocab_size
        
        # 扁平化圖像
        encoder_out = encoder_out.view(batch_size, -1, encoder_dim)
        num_pixels = encoder_out.size(1)
        
        # 排序以便處理填充
        caption_lengths, sort_ind = caption_lengths.sort(dim=0, descending=True)
        encoder_out = encoder_out[sort_ind]
        encoded_captions = encoded_captions[sort_ind]
        
        # 嵌入處理
        embeddings = self.embedding(encoded_captions)
        
        # 初始化 LSTM 狀態
        h, c = self.init_hidden_state(encoder_out)
        
        # 設定最大解碼長度
        decode_lengths = (caption_lengths - 1).tolist()
        max_length = max(decode_lengths)
        
        # 保存所有預測和注意力權重
        predictions = torch.zeros(batch_size, max_length, vocab_size).to(self.device)
        alphas = torch.zeros(batch_size, max_length, num_pixels).to(self.device)
        
        # 逐時間步解碼
        for t in range(max_length):
            batch_size_t = sum([l > t for l in decode_lengths])
            
            # 計算注意力
            alpha, attention_weighted_encoding = self.attention(
                encoder_out[:batch_size_t], h[:batch_size_t])
            
            # 門控機制
            gate = self.sigmoid(self.f_beta(h[:batch_size_t]))
            attention_weighted_encoding = gate * attention_weighted_encoding
            
            # 輸入到LSTM
            h, c = self.decode_step(
                torch.cat([embeddings[:batch_size_t, t, :], attention_weighted_encoding], dim=1),
                (h[:batch_size_t], c[:batch_size_t]))
            
            # 生成預測
            preds = self.fc(self.dropout(h))
            
            # 保存結果
            predictions[:batch_size_t, t, :] = preds
            alphas[:batch_size_t, t, :] = alpha
            
        return predictions, encoded_captions, decode_lengths, alphas, sort_ind