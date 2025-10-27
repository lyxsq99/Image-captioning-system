import torch
import torch.nn as nn
import torchvision.models as models

class Encoder(nn.Module):
    """
    使用預訓練的 ResNet-101 作為編碼器
    """
    def __init__(self, encoded_image_size=14):
        super(Encoder, self).__init__()
        self.enc_image_size = encoded_image_size
        
        # 使用預訓練的 ResNet-101
        resnet = models.resnet101(pretrained=True)
        
        # 移除最後的全連接層和平均池化層
        modules = list(resnet.children())[:-2]
        self.resnet = nn.Sequential(*modules)
        
        # 調整圖像大小的自適應池化層
        self.adaptive_pool = nn.AdaptiveAvgPool2d((encoded_image_size, encoded_image_size))
        
        # 微調
        self.fine_tune()
        
    def forward(self, images):
        """
        前向傳播
        :param images: 輸入圖像, shape (batch_size, 3, height, width)
        :return: 編碼後的圖像特徵
        """
        out = self.resnet(images)  # (batch_size, 2048, height/32, width/32)
        out = self.adaptive_pool(out)  # (batch_size, 2048, encoded_image_size, encoded_image_size)
        out = out.permute(0, 2, 3, 1)  # (batch_size, encoded_image_size, encoded_image_size, 2048)
        
        # 展平空間維度
        batch_size = out.size(0)
        out = out.view(batch_size, -1, out.size(3))  # (batch_size, num_pixels, 2048)
        
        return out
    
    def fine_tune(self, fine_tune=True):
        """
        是否微調編碼器
        :param fine_tune: 是否微調開關
        """
        # 凍結或解凍參數
        for p in self.resnet.parameters():
            p.requires_grad = fine_tune