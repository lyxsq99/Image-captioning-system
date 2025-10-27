import torch
import torch.nn as nn
from .encoder import Encoder
from .decoder import DecoderWithAttention

class CaptionModel(nn.Module):
    """
    完整的標題生成模型
    """
    def __init__(self, vocab_size, embed_dim=256, attention_dim=256, encoder_dim=2048, decoder_dim=512, dropout=0.5):
        """
        :param vocab_size: 詞彙表大小
        :param embed_dim: 詞嵌入維度
        :param attention_dim: 注意力機制維度
        :param encoder_dim: 編碼器特徵維度
        :param decoder_dim: 解碼器RNN維度
        :param dropout: dropout率
        """
        super(CaptionModel, self).__init__()
        self.encoder = Encoder()
        self.decoder = DecoderWithAttention(
            attention_dim=attention_dim,
            embed_dim=embed_dim,
            decoder_dim=decoder_dim,
            vocab_size=vocab_size,
            encoder_dim=encoder_dim,
            dropout=dropout
        )
        
    def forward(self, images, captions, caption_lengths):
        """
        前向傳播
        :param images: 輸入圖像
        :param captions: 標題
        :param caption_lengths: 標題長度
        :return: 預測
        """
        encoder_out = self.encoder(images)
        decoder_outputs = self.decoder(encoder_out, captions, caption_lengths)
        return decoder_outputs
    
    def caption_image(self, image, vocabulary, max_length=20):
        """
        使用貪婪解碼生成標題
        :param image: 輸入圖像
        :param vocabulary: 詞彙表
        :param max_length: 生成標題的最大長度
        :return: 生成的標題
        """
        # 移至推論模式
        self.eval()
        device = image.device
    
        with torch.no_grad():
            # 編碼圖像
            encoder_out = self.encoder(image.unsqueeze(0))
            
            # 初始化解碼器
            h, c = self.decoder.init_hidden_state(encoder_out)
            
            # 準備起始標記 <start>
            start_token = vocabulary.word2idx['<start>']
            end_token = vocabulary.word2idx['<end>']
            
            # 初始輸入是起始標記
            inputs = torch.LongTensor([start_token]).to(device)
            
            # 保存生成的句子
            gen_caption = []
            
            # 注意力權重
            alphas = []
            
            for _ in range(max_length):
                # 嵌入
                embeddings = self.decoder.embedding(inputs).unsqueeze(1)
                
                # 注意力
                alpha, attention_weighted_encoding = self.decoder.attention(encoder_out, h)
                
                # 保存注意力權重
                alphas.append(alpha.cpu().numpy())
                
                # LSTM步驟
                h, c = self.decoder.decode_step(
                    torch.cat([embeddings.squeeze(1), attention_weighted_encoding], dim=1),
                    (h, c))
                
                # 生成預測
                predictions = self.decoder.fc(h)
                
                # 貪婪解碼
                predicted_token = predictions.argmax(dim=1)
                
                # 如果達到終止標記則停止
                if predicted_token.item() == end_token:
                    break
                
                # 添加到生成的句子中
                gen_caption.append(predicted_token.item())
                
                # 更新輸入
                inputs = predicted_token
            
            # 轉換回單詞
            words = [vocabulary.idx2word[idx] for idx in gen_caption]
            
        return words, alphas