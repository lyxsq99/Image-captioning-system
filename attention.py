import torch
import torch.nn as nn
import torch.nn.functional as F

class Attention(nn.Module):
    def __init__(self, encoder_dim, decoder_dim, attention_dim):
        """
        初始化注意力機制模組
        :param encoder_dim: 編碼器輸出維度
        :param decoder_dim: 解碼器輸出維度
        :param attention_dim: 注意力機制的內部維度
        """
        super(Attention, self).__init__()
        self.encoder_att = nn.Linear(encoder_dim, attention_dim)
        self.decoder_att = nn.Linear(decoder_dim, attention_dim)
        self.full_att = nn.Linear(attention_dim, 1)
        self.relu = nn.ReLU()
        self.softmax = nn.Softmax(dim=1)

    def forward(self, encoder_out, decoder_hidden):
        """
        前向傳播
        :param encoder_out: 編碼器輸出, shape (batch_size, num_pixels, encoder_dim)
        :param decoder_hidden: 解碼器隱藏狀態, shape (batch_size, decoder_dim)
        :return: attention weights and weighted encoding
        """
        # 首先，處理編碼器輸出
        att1 = self.encoder_att(encoder_out)  # (batch_size, num_pixels, attention_dim)
        
        # 處理解碼器隱藏狀態
        att2 = self.decoder_att(decoder_hidden)  # (batch_size, attention_dim)
        
        # 加法注意力
        att = self.full_att(self.relu(att1 + att2.unsqueeze(1))).squeeze(2)  # (batch_size, num_pixels)
        
        # 應用 softmax 取得注意力權重
        alpha = self.softmax(att)  # (batch_size, num_pixels)
        
        # 注意力權重與編碼輸出的加權和
        attention_weighted_encoding = (encoder_out * alpha.unsqueeze(2)).sum(dim=1)  # (batch_size, encoder_dim)
        
        return alpha, attention_weighted_encoding