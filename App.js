import React, { useState, useRef, useEffect } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Container,
  Paper,
  Button,
  IconButton,
  Box,
  Slider,
  FormControl,
  Select,
  MenuItem,
  TextField,
  Chip,
  Grid,
  Link,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Switch,
  FormControlLabel,
  Snackbar,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Tabs,
  Tab,
  RadioGroup,
  Radio,
  Badge,
  Fab,
  Menu,
  ButtonGroup,
  MobileStepper,
  CircularProgress,
} from '@mui/material';
import {
  Contrast,
  TextFields,
  CloudUpload,
  PhotoCamera,
  Description,
  Settings,
  ZoomIn,
  ZoomOut,
  Help,
  AccessibilityNew,
  Keyboard,
  FormatSize,
  ColorLens,
  Home,
  History,
  FolderOpen,
  Save,
  Translate,
  Palette,
  Visibility,
  Mic,
  MicOff,
  RecordVoiceOver,
  VolumeUp,
  Edit,
  GetApp,
  Code,
  PictureAsPdf,
  Delete,
  ContentCut,
  Backspace,
  AddCircle,
  Check,
  Close,
  KeyboardVoice,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  SaveAlt,
} from '@mui/icons-material';

// 如果需要PDF功能，請取消註釋下面一行並安裝相應庫
import html2pdf from 'html2pdf.js';

// 多語言支持
const translations = {
  'zh-TW': {
    appTitle: '無障礙圖像標註系統',
    mainFeatures: '主要功能',
    uploadImage: '上傳圖像',
    saveCaption: '保存標註',
    saveAllCaptions: '保存全部標註',
    history: '歷史記錄',
    accessibilitySettings: '無障礙設置',
    fontSize: '字體大小',
    darkMode: '深色模式',
    highContrast: '高對比度',
    colorBlindMode: '色盲模式',
    suitableForLowVision: '更適合弱視用戶',
    improveReadability: '提高可讀性',
    imageUploadAndCaption: '圖像上傳與標註',
    supportedFormats: '支持的格式: JPG, PNG, GIF (最大 10MB)',
    shortcutHint: '快捷鍵: Ctrl+O 打開文件選擇器',
    pleaseUpload: '請上傳一張或多張圖像以開始',
    dragAndDropHint: '您可以點擊下面的「選擇圖像」按鈕，或將圖像拖放到此區域',
    selectImage: '選擇圖像',
    generatedCaption: '生成的圖像標註',
    editHint: '您可以編輯上面的標註以更好地描述圖像內容',
    processing: '正在處理圖像並生成標註...',
    selectOtherImage: '選擇其他圖像',
    noHistory: '尚無保存的標註記錄',
    historyHint: '標註保存後將顯示在此處',
    settings: '系統設置',
    fontSettings: '字體設置',
    fontSizeRecommendation: '建議值: 普通視力 16px，弱視用戶 24px 以上',
    displaySettings: '顯示設置',
    darkModeHint: '深色背景可減少眼睛疲勞，特別適合弱視用戶',
    highContrastHint: '提高文字與背景對比度，符合WCAG 2.0 AA標準 (4.5:1比例)',
    colorBlindSettings: '色盲輔助設置',
    colorBlindModeHint: '優化色彩以適應不同類型的色盲',
    colorBlindTypes: {
      normal: '正常視覺',
      protanopia: '紅色色盲',
      deuteranopia: '綠色色盲',
      tritanopia: '藍色色盲',
      achromatopsia: '全色盲'
    },
    keyboardShortcuts: '鍵盤快捷鍵',
    shortcuts: {
      openFile: '打開文件選擇器',
      saveCaption: '保存當前標註',
      saveAllCaptions: '保存所有標註',
      increaseFontSize: '增大字體',
      decreaseFontSize: '減小字體',
      openSettings: '打開設置',
      openHelp: '打開幫助',
      toggleVoiceCommand: '開關語音指令',
      readCaption: '朗讀標註',
      nextImage: '下一張圖片',
      previousImage: '上一張圖片'
    },
    close: '關閉',
    helpGuide: '幫助指南',
    systemDescription: '系統使用說明',
    systemPurpose: '此系統的設計目的是協助視障人士進行圖像標註，提供高度無障礙的用戶體驗。',
    basicSteps: '基本操作步驟:',
    step1: '上傳圖像',
    step1Detail: '點擊「選擇圖像」按鈕或使用快捷鍵Ctrl+O選擇一張或多張圖像文件',
    step2: '查看並編輯標註',
    step2Detail: '系統自動生成標註後，您可以根據需要進行編輯',
    step3: '保存標註',
    step3Detail: '點擊「保存標註」按鈕或使用快捷鍵Ctrl+S保存當前標註',
    accessibilityFeatures: '無障礙功能:',
    fontSizeAdjustment: '字體大小調整',
    fontSizeAdjustmentDetail: '使用界面上的+/-按鈕或快捷鍵Ctrl++/Ctrl+-調整文字大小',
    darkModeFeature: '深色模式',
    darkModeFeatureDetail: '減少眼睛疲勞，適合弱視用戶',
    highContrastFeature: '高對比度',
    highContrastFeatureDetail: '提高文字與背景對比度，符合WCAG 2.0 AA標準',
    colorBlindFeature: '色盲輔助',
    colorBlindFeatureDetail: '為不同類型的色盲提供優化的色彩方案',
    keyboardNavigation: '鍵盤導航',
    keyboardNavigationDetail: '所有功能均可通過鍵盤訪問',
    voiceCommandFeature: '語音指令',
    voiceCommandFeatureDetail: '使用語音控制系統各項功能',
    needMoreHelp: '需要更多幫助?',
    contactSupport: '如果您需要技術支持或有任何建議，請聯繫我們的支持團隊:',
    imageProcessed: '圖像已成功處理並生成標註',
    processingImage: '正在處理圖像...',
    captionSaved: '標註已保存到歷史記錄',
    allCaptionsSaved: '所有標註已保存到歷史記錄',
    noCaptionToSave: '沒有圖像或標註可保存',
    language: '語言',
    languageSettings: '語言設置',
    traditionalChinese: '繁體中文',
    simplifiedChinese: '簡體中文',
    english: '英文',
    voiceCommand: '語音指令',
    voiceCommandSettings: '語音指令設置',
    enableVoiceCommand: '啟用語音指令',
    voiceCommandActive: '語音指令已啟用',
    voiceCommandInactive: '語音指令已停用',
    listeningForCommands: '正在聆聽語音指令...',
    voiceCommandList: '可用語音指令列表',
    voiceCommands: {
      uploadImage: '上傳圖像',
      saveCaption: '保存標註',
      saveAllCaptions: '保存所有標註',
      increaseFontSize: '增大字體',
      decreaseFontSize: '減小字體',
      toggleDarkMode: '切換深色模式',
      toggleHighContrast: '切換高對比度',
      openSettings: '打開設置',
      openHelp: '打開幫助',
      goToHistory: '查看歷史記錄',
      nextImage: '下一張圖片',
      previousImage: '上一張圖片'
    },
    voiceCommandTips: '語音指令使用技巧',
    voiceCommandExample: '例如，說"上傳圖像"來打開文件選擇器',
    voiceCommandNotSupported: '您的瀏覽器不支持語音識別功能',
    voiceCommandError: '語音識別出錯，請重試',
    voiceCommandTimeout: '未檢測到語音輸入',
    voiceCommandRecognized: '識別到指令：',
    startListening: '開始聆聽',
    stopListening: '停止聆聽',
    readCaption: '朗讀標註',
    textToSpeechSettings: '語音合成設置',
    enableTextToSpeech: '啟用文本朗讀',
    textToSpeechActive: '文本朗讀已啟用',
    textToSpeechInactive: '文本朗讀已停用',
    readingCaption: '正在朗讀標註...',
    voiceSettingsSaved: '語音設置已保存',
    speechRate: '語速',
    speechPitch: '音調',
    speechVoice: '語音',
    testVoice: '測試語音',
    voiceAssistant: '語音助手',
    autoReadCaptions: '自動朗讀生成的標註',
    voiceCommandsHelp: '語音指令幫助',
    voiceCommandsHelpDetail: '您可以說出以下指令控制系統：',
    downloadAs: '下載為',
    downloadHTML: '下載 HTML',
    downloadPDF: '下載 PDF',
    downloadText: '下載文字檔',
    completed: '完成',
    captionEdited: '標註已編輯完成',
    edit: '編輯',
    save: '保存',
    cancel: '取消',
    delete: '刪除',
    deleteConfirm: '確定要刪除這個標註嗎？',
    yes: '是',
    no: '否',
    deleteSuccess: '標註已刪除',
    exportAllCaptions: '導出全部標註',
    timestamp: '時間',
    pdfGenerationError: 'PDF生成失敗，改為下載HTML',
    loadingPdfLibrary: '正在加載PDF生成庫...',
    unableToLoadPdfLibrary: '無法加載PDF生成庫，改為下載HTML',
    allCaptions: '所有標註',
    quickAccessShortcuts: '快速訪問快捷鍵：',
    keyboardShortcutGuide: '鍵盤快捷鍵指南',
    shortcutDescription: '以下快捷鍵可幫助您更快地使用系統功能：',
    voiceInputEnabled: '語音輸入已啟用',
    voiceInputStarted: '語音輸入已開始，請說話',
    voiceInputStopped: '語音輸入已停止',
    startVoiceInput: '開始語音輸入',
    stopVoiceInput: '停止語音輸入',
    editingCaption: '正在編輯標註',
    voiceEditHint: '您可以使用語音進行編輯。說「刪除文字」或「添加文字」等指令',
    deleteText: '刪除文字',
    clearText: '清空文本',
    addText: '添加文字',
    saveEdit: '保存編輯',
    cancelEdit: '取消編輯',
    voiceInputTips: '語音輸入提示：',
    decreaseText: '減少文字',
    increaseText: '增加文字',
    editTools: '編輯工具',
    speakToEdit: '說話以編輯',
    imageNavigation: '圖像導航',
    nextImage: '下一張圖片',
    previousImage: '上一張圖片',
    imageCount: '圖像 {current} / {total}',
    multipleImagesUploaded: '已上傳 {count} 張圖像',
    browseImages: '瀏覽圖像',
    uploadedImages: '已上傳圖像',
    translating: '正在處理...',
    translationFailed: '語言處理失敗，使用原始標註',
    translationSucceeded: '語言處理成功',
    waitingForAllImages: '等待所有圖像處理完成...',
    allImagesProcessed: '所有圖像處理完成'
  },
  'zh-CN': {
    appTitle: '无障碍图像标注系统',
    mainFeatures: '主要功能',
    uploadImage: '上传图像',
    saveCaption: '保存标注',
    saveAllCaptions: '保存全部标注',
    history: '历史记录',
    accessibilitySettings: '无障碍设置',
    fontSize: '字体大小',
    darkMode: '深色模式',
    highContrast: '高对比度',
    colorBlindMode: '色盲模式',
    suitableForLowVision: '更适合弱视用户',
    improveReadability: '提高可读性',
    imageUploadAndCaption: '图像上传与标注',
    supportedFormats: '支持的格式: JPG, PNG, GIF (最大 10MB)',
    shortcutHint: '快捷键: Ctrl+O 打开文件选择器',
    pleaseUpload: '请上传一张或多张图像以开始',
    dragAndDropHint: '您可以点击下面的「选择图像」按钮，或将图像拖放到此区域',
    selectImage: '选择图像',
    generatedCaption: '生成的图像标注',
    editHint: '您可以编辑上面的标注以更好地描述图像内容',
    processing: '正在处理图像并生成标注...',
    selectOtherImage: '选择其他图像',
    noHistory: '尚无保存的标注记录',
    historyHint: '标注保存后将显示在此处',
    settings: '系统设置',
    fontSettings: '字体设置',
    fontSizeRecommendation: '建议值: 普通视力 16px，弱视用户 24px 以上',
    displaySettings: '显示设置',
    darkModeHint: '深色背景可减少眼睛疲劳，特别适合弱视用户',
    highContrastHint: '提高文字与背景对比度，符合WCAG 2.0 AA标准 (4.5:1比例)',
    colorBlindSettings: '色盲辅助设置',
    colorBlindModeHint: '优化色彩以适应不同类型的色盲',
    colorBlindTypes: {
      normal: '正常视觉',
      protanopia: '红色色盲',
      deuteranopia: '绿色色盲',
      tritanopia: '蓝色色盲',
      achromatopsia: '全色盲'
    },
    keyboardShortcuts: '键盘快捷键',
    shortcuts: {
      openFile: '打开文件选择器',
      saveCaption: '保存当前标注',
      saveAllCaptions: '保存所有标注',
      increaseFontSize: '增大字体',
      decreaseFontSize: '减小字体',
      openSettings: '打开设置',
      openHelp: '打开帮助',
      toggleVoiceCommand: '开关语音指令',
      readCaption: '朗读标注',
      nextImage: '下一张图片',
      previousImage: '上一张图片'
    },
    close: '关闭',
    helpGuide: '帮助指南',
    systemDescription: '系统使用说明',
    systemPurpose: '此系统的设计目的是协助视障人士进行图像标注，提供高度无障碍的用户体验。',
    basicSteps: '基本操作步骤:',
    step1: '上传图像',
    step1Detail: '点击「选择图像」按钮或使用快捷键Ctrl+O选择一张或多张图像文件',
    step2: '查看并编辑标注',
    step2Detail: '系统自动生成标注后，您可以根据需要进行编辑',
    step3: '保存标注',
    step3Detail: '点击「保存标注」按钮或使用快捷键Ctrl+S保存当前标注',
    accessibilityFeatures: '无障碍功能:',
    fontSizeAdjustment: '字体大小调整',
    fontSizeAdjustmentDetail: '使用界面上的+/-按钮或快捷键Ctrl++/Ctrl+-调整文字大小',
    darkModeFeature: '深色模式',
    darkModeFeatureDetail: '减少眼睛疲劳，适合弱视用户',
    highContrastFeature: '高对比度',
    highContrastFeatureDetail: '提高文字与背景对比度，符合WCAG 2.0 AA标准',
    colorBlindFeature: '色盲辅助',
    colorBlindFeatureDetail: '为不同类型的色盲提供优化的色彩方案',
    keyboardNavigation: '键盘导航',
    keyboardNavigationDetail: '所有功能均可通过键盘访问',
    voiceCommandFeature: '语音指令',
    voiceCommandFeatureDetail: '使用语音控制系统各项功能',
    needMoreHelp: '需要更多帮助?',
    contactSupport: '如果您需要技术支持或有任何建议，请联系我们的支持团队:',
    imageProcessed: '图像已成功处理并生成标注',
    processingImage: '正在处理图像...',
    captionSaved: '标注已保存到历史记录',
    allCaptionsSaved: '所有标注已保存到历史记录',
    noCaptionToSave: '没有图像或标注可保存',
    language: '语言',
    languageSettings: '语言设置',
    traditionalChinese: '繁体中文',
    simplifiedChinese: '简体中文',
    english: '英文',
    voiceCommand: '语音指令',
    voiceCommandSettings: '语音指令设置',
    enableVoiceCommand: '启用语音指令',
    voiceCommandActive: '语音指令已启用',
    voiceCommandInactive: '语音指令已停用',
    listeningForCommands: '正在聆听语音指令...',
    voiceCommandList: '可用语音指令列表',
    voiceCommands: {
      uploadImage: '上传图像',
      saveCaption: '保存标注',
      saveAllCaptions: '保存所有标注',
      increaseFontSize: '增大字体',
      decreaseFontSize: '减小字体',
      toggleDarkMode: '切换深色模式',
      toggleHighContrast: '切换高对比度',
      openSettings: '打开设置',
      openHelp: '打开帮助',
      goToHistory: '查看历史记录',
      nextImage: '下一张图片',
      previousImage: '上一张图片'
    },
    voiceCommandTips: '语音指令使用技巧',
    voiceCommandExample: '例如，说"上传图像"来打开文件选择器',
    voiceCommandNotSupported: '您的浏览器不支持语音识别功能',
    voiceCommandError: '语音识别出错，请重试',
    voiceCommandTimeout: '未检测到语音输入',
    voiceCommandRecognized: '识别到指令：',
    startListening: '开始聆听',
    stopListening: '停止聆听',
    readCaption: '朗读标注',
    textToSpeechSettings: '语音合成设置',
    enableTextToSpeech: '启用文本朗读',
    textToSpeechActive: '文本朗读已启用',
    textToSpeechInactive: '文本朗读已停用',
    readingCaption: '正在朗读标注...',
    voiceSettingsSaved: '语音设置已保存',
    speechRate: '语速',
    speechPitch: '音调',
    speechVoice: '语音',
    testVoice: '测试语音',
    voiceAssistant: '语音助手',
    autoReadCaptions: '自动朗读生成的标注',
    voiceCommandsHelp: '语音指令帮助',
    voiceCommandsHelpDetail: '您可以说出以下指令控制系统：',
    downloadAs: '下载为',
    downloadHTML: '下载 HTML',
    downloadPDF: '下载 PDF',
    downloadText: '下载文本文件',
    completed: '完成',
    captionEdited: '标注已编辑完成',
    edit: '编辑',
    save: '保存',
    cancel: '取消',
    delete: '删除',
    deleteConfirm: '确定要删除这个标注吗？',
    yes: '是',
    no: '否',
    deleteSuccess: '标注已删除',
    exportAllCaptions: '导出全部标注',
    timestamp: '时间',
    pdfGenerationError: 'PDF生成失败，改为下载HTML',
    loadingPdfLibrary: '正在加载PDF生成库...',
    unableToLoadPdfLibrary: '无法加载PDF生成库，改为下载HTML',
    allCaptions: '所有标注',
    quickAccessShortcuts: '快速访问快捷键：',
    keyboardShortcutGuide: '键盘快捷键指南',
    shortcutDescription: '以下快捷键可帮助您更快地使用系统功能：',
    voiceInputEnabled: '语音输入已启用',
    voiceInputStarted: '语音输入已开始，请说话',
    voiceInputStopped: '语音输入已停止',
    startVoiceInput: '开始语音输入',
    stopVoiceInput: '停止语音输入',
    editingCaption: '正在编辑标注',
    voiceEditHint: '您可以使用语音进行编辑。说「删除文字」或「添加文字」等指令',
    deleteText: '删除文字',
    clearText: '清空文本',
    addText: '添加文字',
    saveEdit: '保存编辑',
    cancelEdit: '取消编辑',
    voiceInputTips: '语音输入提示：',
    decreaseText: '减少文字',
    increaseText: '增加文字',
    editTools: '编辑工具',
    speakToEdit: '说话以编辑',
    imageNavigation: '图像导航',
    nextImage: '下一张图片',
    previousImage: '上一张图片',
    imageCount: '图像 {current} / {total}',
    multipleImagesUploaded: '已上传 {count} 张图像',
    browseImages: '浏览图像',
    uploadedImages: '已上传图像',
    translating: '正在处理...',
    translationFailed: '语言处理失败，使用原始标注',
    translationSucceeded: '语言处理成功',
    waitingForAllImages: '等待所有图像处理完成...',
    allImagesProcessed: '所有图像处理完成'
  },
  'en': {
    appTitle: 'Accessible Image Caption System',
    mainFeatures: 'Main Features',
    uploadImage: 'Upload Image',
    saveCaption: 'Save Caption',
    saveAllCaptions: 'Save All Captions',
    history: 'History',
    accessibilitySettings: 'Accessibility Settings',
    fontSize: 'Font Size',
    darkMode: 'Dark Mode',
    highContrast: 'High Contrast',
    colorBlindMode: 'Color Blind Mode',
    suitableForLowVision: 'Better for low vision',
    improveReadability: 'Improve readability',
    imageUploadAndCaption: 'Image Upload & Caption',
    supportedFormats: 'Supported formats: JPG, PNG, GIF (Max 10MB)',
    shortcutHint: 'Shortcut: Ctrl+O to open file selector',
    pleaseUpload: 'Please upload one or more images to start',
    dragAndDropHint: 'You can click the "Select Image" button below, or drag and drop images to this area',
    selectImage: 'Select Image',
    generatedCaption: 'Generated Image Caption',
    editHint: 'You can edit the caption above to better describe the image content',
    processing: 'Processing image and generating caption...',
    selectOtherImage: 'Select Other Images',
    noHistory: 'No saved captions yet',
    historyHint: 'Saved captions will appear here',
    settings: 'System Settings',
    fontSettings: 'Font Settings',
    fontSizeRecommendation: 'Recommended: 16px for normal vision, 24px+ for low vision',
    displaySettings: 'Display Settings',
    darkModeHint: 'Dark background reduces eye strain, especially good for low vision users',
    highContrastHint: 'Increases text-background contrast, meets WCAG 2.0 AA standards (4.5:1 ratio)',
    colorBlindSettings: 'Color Blind Assistance',
    colorBlindModeHint: 'Optimizes colors for different types of color blindness',
    colorBlindTypes: {
      normal: 'Normal Vision',
      protanopia: 'Red-Blind (Protanopia)',
      deuteranopia: 'Green-Blind (Deuteranopia)',
      tritanopia: 'Blue-Blind (Tritanopia)',
      achromatopsia: 'Complete Color Blindness'
    },
    keyboardShortcuts: 'Keyboard Shortcuts',
    shortcuts: {
      openFile: 'Open file selector',
      saveCaption: 'Save current caption',
      saveAllCaptions: 'Save all captions',
      increaseFontSize: 'Increase font size',
      decreaseFontSize: 'Decrease font size',
      openSettings: 'Open settings',
      openHelp: 'Open help',
      toggleVoiceCommand: 'Toggle voice commands',
      readCaption: 'Read caption aloud',
      nextImage: 'Next image',
      previousImage: 'Previous image'
    },
    close: 'Close',
    helpGuide: 'Help Guide',
    systemDescription: 'System Instructions',
    systemPurpose: 'This system is designed to assist visually impaired users with image captioning, providing a highly accessible user experience.',
    basicSteps: 'Basic Steps:',
    step1: 'Upload an Image',
    step1Detail: 'Click the "Select Image" button or use Ctrl+O shortcut to select one or more image files',
    step2: 'Review and Edit Caption',
    step2Detail: 'After the system automatically generates a caption, you can edit it as needed',
    step3: 'Save Caption',
    step3Detail: 'Click the "Save Caption" button or use Ctrl+S shortcut to save the current caption',
    accessibilityFeatures: 'Accessibility Features:',
    fontSizeAdjustment: 'Font Size Adjustment',
    fontSizeAdjustmentDetail: 'Use the +/- buttons or Ctrl++/Ctrl+- shortcuts to adjust text size',
    darkModeFeature: 'Dark Mode',
    darkModeFeatureDetail: 'Reduces eye strain, good for low vision users',
    highContrastFeature: 'High Contrast',
    highContrastFeatureDetail: 'Increases text-background contrast, meets WCAG 2.0 AA standards',
    colorBlindFeature: 'Color Blind Assistance',
    colorBlindFeatureDetail: 'Provides optimized color schemes for different types of color blindness',
    keyboardNavigation: 'Keyboard Navigation',
    keyboardNavigationDetail: 'All functions are accessible via keyboard',
    voiceCommandFeature: 'Voice Commands',
    voiceCommandFeatureDetail: 'Control the system using voice instructions',
    needMoreHelp: 'Need More Help?',
    contactSupport: 'If you need technical support or have any suggestions, please contact our support team:',
    imageProcessed: 'Image successfully processed and caption generated',
    processingImage: 'Processing image...',
    captionSaved: 'Caption saved to history',
    allCaptionsSaved: 'All captions saved to history',
    noCaptionToSave: 'No image or caption to save',
    language: 'Language',
    languageSettings: 'Language Settings',
    traditionalChinese: 'Traditional Chinese',
    simplifiedChinese: 'Simplified Chinese',
    english: 'English',
    voiceCommand: 'Voice Command',
    voiceCommandSettings: 'Voice Command Settings',
    enableVoiceCommand: 'Enable Voice Commands',
    voiceCommandActive: 'Voice commands are active',
    voiceCommandInactive: 'Voice commands are inactive',
    listeningForCommands: 'Listening for voice commands...',
    voiceCommandList: 'Available Voice Commands',
    voiceCommands: {
      uploadImage: 'upload image',
      saveCaption: 'save caption',
      saveAllCaptions: 'save all captions',
      increaseFontSize: 'increase font size',
      decreaseFontSize: 'decrease font size',
      toggleDarkMode: 'toggle dark mode',
      toggleHighContrast: 'toggle high contrast',
      openSettings: 'open settings',
      openHelp: 'open help',
      goToHistory: 'go to history',
      nextImage: 'next image',
      previousImage: 'previous image'
    },
    voiceCommandTips: 'Voice Command Tips',
    voiceCommandExample: 'For example, say "upload image" to open the file selector',
    voiceCommandNotSupported: 'Your browser does not support speech recognition',
    voiceCommandError: 'Speech recognition error, please try again',
    voiceCommandTimeout: 'No speech detected',
    voiceCommandRecognized: 'Recognized command:',
    startListening: 'Start Listening',
    stopListening: 'Stop Listening',
    readCaption: 'Read Caption',
    textToSpeechSettings: 'Text-to-Speech Settings',
    enableTextToSpeech: 'Enable Text-to-Speech',
    textToSpeechActive: 'Text-to-speech is active',
    textToSpeechInactive: 'Text-to-speech is inactive',
    readingCaption: 'Reading caption...',
    voiceSettingsSaved: 'Voice settings saved',
    speechRate: 'Speech Rate',
    speechPitch: 'Pitch',
    speechVoice: 'Voice',
    testVoice: 'Test Voice',
    voiceAssistant: 'Voice Assistant',
    autoReadCaptions: 'Automatically read generated captions',
    voiceCommandsHelp: 'Voice Commands Help',
    voiceCommandsHelpDetail: 'You can say the following commands to control the system:',
    downloadAs: 'Download as',
    downloadHTML: 'Download HTML',
    downloadPDF: 'Download PDF',
    downloadText: 'Download Text File',
    completed: 'completed',
    captionEdited: 'Caption edited successfully',
    edit: 'Edit',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    deleteConfirm: 'Are you sure you want to delete this caption?',
    yes: 'Yes',
    no: 'No',
    deleteSuccess: 'Caption deleted successfully',
    exportAllCaptions: 'Export All Captions',
    timestamp: 'Timestamp',
    pdfGenerationError: 'PDF generation failed, downloading HTML instead',
    loadingPdfLibrary: 'Loading PDF generation library...',
    unableToLoadPdfLibrary: 'Unable to load PDF library, downloading HTML instead',
    allCaptions: 'All Captions',
    quickAccessShortcuts: 'Quick Access Shortcuts:',
    keyboardShortcutGuide: 'Keyboard Shortcut Guide',
    shortcutDescription: 'The following shortcuts can help you use the system features more quickly:',
    voiceInputEnabled: 'Voice input enabled',
    voiceInputStarted: 'Voice input started, please speak',
    voiceInputStopped: 'Voice input stopped',
    startVoiceInput: 'Start Voice Input',
    stopVoiceInput: 'Stop Voice Input',
    editingCaption: 'Editing Caption',
    voiceEditHint: 'You can use voice to edit. Say commands like "delete text" or "add text"',
    deleteText: 'Delete text',
    clearText: 'Clear text',
    addText: 'Add text',
    saveEdit: 'Save edit',
    cancelEdit: 'Cancel edit',
    voiceInputTips: 'Voice Input Tips:',
    decreaseText: 'Decrease text',
    increaseText: 'Increase text',
    editTools: 'Edit Tools',
    speakToEdit: 'Speak to edit',
    imageNavigation: 'Image Navigation',
    nextImage: 'Next Image',
    previousImage: 'Previous Image',
    imageCount: 'Image {current} / {total}',
    multipleImagesUploaded: '{count} images uploaded',
    browseImages: 'Browse Images',
    uploadedImages: 'Uploaded Images',
    translating: 'Processing...',
    translationFailed: 'Language Processing failed, using original caption',
    translationSucceeded: 'Language Processing successful',
    waitingForAllImages: 'Waiting for all images to be processed...',
    allImagesProcessed: 'All images processed'
  }
};

// 添加命令同義詞組 - 增强英文命令识别
const commandSynonyms = {
  'zh-TW': {
    uploadImage: ['上傳圖像', '上傳圖片', '上載圖像', '傳圖', '上傳', '開圖像', '開圖片', '選圖', '傳照片', '上圖', '圖像上傳', '打開圖片', '傳入圖像', '打開圖像', '選擇圖像', '選擇圖片', '上載照片', '上載', '載入圖像', '載入', '導入圖片', '導入圖像'],
    saveCaption: ['保存標註', '儲存標註', '保存', '儲存', '存標註', '保標註', '儲標註', '保存文字', '存文', '保存描述', '保存圖片描述', '儲存文字', '記錄標註', '存圖片標註', '保存標注', '存標注', '儲存說明', '儲存文案', '保存文案', '存下來', '保存這個', '儲存這個', '保存說明', '存説明', '儲存解釋'],
    saveAllCaptions: ['保存所有標註', '儲存所有標註', '保存全部', '儲存全部', '全部保存', '全部儲存', '存所有標註', '存全部標註', '保存所有描述', '儲存所有描述', '保存全部圖片', '儲存全部圖片', '全部存下來'],
    increaseFontSize: ['增大字體', '加大字體', '放大字體', '字體大點', '大字', '放大字', '加大字', '字變大', '字大', '大一點', '調大字', '字體調大', '增加字體', '字放大', '放大一點', '字號增加', '加大文字', '增大文字', '放大文字', '文字變大', '加大字型', '放大字型', '字型增大', '字調大'],
    decreaseFontSize: ['減小字體', '縮小字體', '降低字體', '字體小點', '小字', '縮小字', '減小字', '字變小', '字小', '小一點', '調小字', '字體調小', '減少字體', '字縮小', '縮小一點', '字號減少', '縮小文字', '減小文字', '減少文字', '文字變小', '縮小字型', '減小字型', '字型縮小', '字調小'],
    toggleDarkMode: ['切換深色模式', '深色模式', '暗色模式', '黑色模式', '切換黑色模式', '開夜間模式', '切換夜間模式', '暗模式', '黑模式', '夜間模式', '夜晚模式', '黑暗模式', '深色', '暗色', '黑色背景', '深色背景', '暗色背景', '夜間模式', '夜間', '深色主題', '暗色主題', '黑色主題', '黑夜模式'],
    toggleHighContrast: ['切換高對比度', '高對比度', '對比度', '提高對比', '高對比', '增加對比度', '增強對比', '調高對比', '開啟高對比', '開高對比', '打開高對比', '提高對比度', '開啟高對比度', '調高對比度', '使用高對比度', '打開高對比度', '高對比模式'],
    openSettings: ['打開設置', '開設置', '打開設定', '開設定', '設置', '設定', '系統設置', '選項', '打開選項', '偏好設置', '打開偏好', '開啟設置', '開啟設定', '打開系統設置', '設置頁面', '設定頁面', '調整設置', '調整設定', '調整選項', '開系統設置', '進入設置', '進入設定'],
    openHelp: ['打開幫助', '開幫助', '打開說明', '幫助', '求助', '說明', '怎麼用', '使用方法', '指南', '使用幫助', '使用指南', '操作指南', '操作說明', '系統幫助', '程式說明', '軟體說明', '軟體幫助', '開啟幫助', '開啟說明', '打開指南', '開説明'],
    goToHistory: ['查看歷史記錄', '歷史記錄', '歷史', '看歷史', '顯示歷史', '前往歷史', '打開歷史', '開歷史', '記錄', '查記錄', '標註記錄', '標註歷史', '已保存標註', '已儲存標註', '之前的標註', '查看記錄', '瀏覽歷史', '打開記錄', '過去標註', '查看保存的標註', '查看標註記錄'],
    readCaption: ['朗讀標註', '讀標註', '朗讀', '念標註', '讀出', '閱讀', '讀出來', '讀描述', '請讀', '語音讀出', '播放標註', '讀出標註', '語音讀標註', '語音朗讀', '大聲讀出', '念出來', '讀給我聽', '朗讀出來', '大聲讀標註', '播放文字', '播放內容', '讀出內容', '讀文字', '朗讀文字'],
    nextImage: ['下一張圖片', '下一張', '下一個', '下一頁', '下一項', '往後', '後一張', '後一個', '切換下一張', '看下一張', '前進', '向前', '向右'],
    previousImage: ['上一張圖片', '上一張', '上一個', '上一頁', '上一項', '往前', '前一張', '前一個', '切換上一張', '看上一張', '後退', '向後', '向左'],
    // 编辑相关命令
    deleteText: ['刪除文字', '刪除', '移除文字', '移除', '清除文字', '清除', '删文字'],
    clearText: ['清空文本', '清空', '删除全部', '删全部', '全部删除', '清除全部', '重新输入'],
    addText: ['添加文字', '添加', '加入文字', '加入', '輸入文字', '輸入', '新增文字', '新增'],
    saveEdit: ['保存編輯', '保存', '確認編輯', '確認', '完成編輯', '完成'],
    cancelEdit: ['取消編輯', '取消', '放棄編輯', '放棄', '退出編輯', '退出']
  },
  'zh-CN': {
    uploadImage: ['上传图像', '上传图片', '上载图像', '传图', '上传', '开图像', '开图片', '选图', '传照片', '上图', '图像上传', '打开图片', '传入图像', '打开图像', '选择图像', '选择图片', '上载照片', '上载', '载入图像', '载入', '导入图片', '导入图像'],
    saveCaption: ['保存标注', '储存标注', '保存', '储存', '存标注', '保标注', '储标注', '保存文字', '存文', '保存描述', '保存图片描述', '储存文字', '记录标注', '存图片标注', '保存标注', '存标注', '储存说明', '储存文案', '保存文案', '存下来', '保存这个', '储存这个', '保存说明', '存说明', '储存解释'],
    saveAllCaptions: ['保存所有标注', '储存所有标注', '保存全部', '储存全部', '全部保存', '全部储存', '存所有标注', '存全部标注', '保存所有描述', '储存所有描述', '保存全部图片', '储存全部图片', '全部存下来'],
    increaseFontSize: ['增大字体', '加大字体', '放大字体', '字体大点', '大字', '放大字', '加大字', '字变大', '字大', '大一点', '调大字', '字体调大', '增加字体', '字放大', '放大一点', '字号增加', '加大文字', '增大文字', '放大文字', '文字变大', '加大字型', '放大字型', '字型增大', '字调大'],
    decreaseFontSize: ['减小字体', '缩小字体', '降低字体', '字体小点', '小字', '缩小字', '减小字', '字变小', '字小', '小一点', '调小字', '字体调小', '减少字体', '字缩小', '缩小一点', '字号减少', '缩小文字', '减小文字', '减少文字', '文字变小', '缩小字型', '减小字型', '字型缩小', '字调小'],
    toggleDarkMode: ['切换深色模式', '深色模式', '暗色模式', '黑色模式', '切换黑色模式', '开夜间模式', '切换夜间模式', '暗模式', '黑模式', '夜间模式', '夜晚模式', '黑暗模式', '深色', '暗色', '黑色背景', '深色背景', '暗色背景', '夜间模式', '夜间', '深色主题', '暗色主题', '黑色主题', '黑夜模式'],
    toggleHighContrast: ['切换高对比度', '高对比度', '对比度', '提高对比', '高对比', '增加对比度', '增强对比', '调高对比', '开启高对比', '开高对比', '打开高对比', '提高对比度', '开启高对比度', '调高对比度', '使用高对比度', '打开高对比度', '高对比模式'],
    openSettings: ['打开设置', '开设置', '打开设定', '开设定', '设置', '设定', '系统设置', '选项', '打开选项', '偏好设置', '打开偏好', '开启设置', '开启设定', '打开系统设置', '设置页面', '设定页面', '调整设置', '调整设定', '调整选项', '开系统设置', '进入设置', '进入设定'],
    openHelp: ['打开帮助', '开帮助', '打开说明', '帮助', '求助', '说明', '怎么用', '使用方法', '指南', '使用帮助', '使用指南', '操作指南', '操作说明', '系统帮助', '程序说明', '软件说明', '软件帮助', '开启帮助', '开启说明', '打开指南', '开说明'],
    goToHistory: ['查看历史记录', '历史记录', '历史', '看历史', '显示历史', '前往历史', '打开历史', '开历史', '记录', '查记录', '标注记录', '标注历史', '已保存标注', '已储存标注', '之前的标注', '查看记录', '浏览历史', '打开记录', '过去标注', '查看保存的标注', '查看标注记录'],
    readCaption: ['朗读标注', '读标注', '朗读', '念标注', '读出', '阅读', '读出来', '读描述', '请读', '语音读出', '播放标注', '读出标注', '语音读标注', '语音朗读', '大声读出', '念出来', '读给我听', '朗读出来', '大声读标注', '播放文字', '播放内容', '读出内容', '读文字', '朗读文字'],
    nextImage: ['下一张图片', '下一张', '下一个', '下一页', '下一项', '往后', '后一张', '后一个', '切换下一张', '看下一张', '前进', '向前', '向右'],
    previousImage: ['上一张图片', '上一张', '上一个', '上一页', '上一项', '往前', '前一张', '前一个', '切换上一张', '看上一张', '后退', '向后', '向左'],
    // 编辑相关命令
    deleteText: ['删除文字', '删除', '移除文字', '移除', '清除文字', '清除', '删文字'],
    clearText: ['清空文本', '清空', '删除全部', '删全部', '全部删除', '清除全部', '重新输入'],
    addText: ['添加文字', '添加', '加入文字', '加入', '输入文字', '输入', '新增文字', '新增'],
    saveEdit: ['保存编辑', '保存', '确认编辑', '确认', '完成编辑', '完成'],
    cancelEdit: ['取消编辑', '取消', '放弃编辑', '放弃', '退出编辑', '退出']
  },
  'en': {
    uploadImage: ['upload image', 'upload picture', 'open image', 'select image', 'choose image', 'get image', 'load image', 'import image', 'add image', 'upload photo', 'select picture', 'choose photo', 'open picture', 'new image', 'add picture', 'load picture', 'image', 'picture', 'photo', 'upload a picture', 'upload an image', 'fetch image', 'browse for image'],
    saveCaption: ['save caption', 'store caption', 'keep caption', 'save description', 'store description', 'save text', 'save', 'store', 'keep', 'save this caption', 'store this description', 'save this text', 'save this', 'save it', 'keep it', 'commit caption', 'save the description', 'record description', 'save annotation', 'store annotation'],
    saveAllCaptions: ['save all captions', 'store all captions', 'save all', 'store all', 'keep all', 'save all descriptions', 'store all descriptions', 'save everything', 'store everything', 'save all annotations', 'save all images', 'store all images', 'save all text'],
    increaseFontSize: ['increase font size', 'larger font', 'bigger font', 'make font bigger', 'increase text size', 'larger text', 'bigger text', 'text bigger', 'font bigger', 'enlarge font', 'enlarge text', 'make text larger', 'bigger', 'larger', 'increase size', 'make bigger', 'increase the font', 'make font larger', 'increase the text size'],
    decreaseFontSize: ['decrease font size', 'smaller font', 'reduce font size', 'make font smaller', 'decrease text size', 'smaller text', 'reduce text size', 'text smaller', 'font smaller', 'shrink font', 'shrink text', 'make text smaller', 'smaller', 'reduce size', 'make smaller', 'decrease the font', 'make font smaller', 'reduce the text size'],
    toggleDarkMode: ['toggle dark mode', 'switch dark mode', 'dark mode', 'enable dark mode', 'disable dark mode', 'switch to dark mode', 'change to dark mode', 'night mode', 'dark theme', 'enable night mode', 'switch theme', 'toggle theme', 'enable dark theme', 'switch to dark theme', 'dark', 'darker', 'change to dark', 'toggle night mode'],
    toggleHighContrast: ['toggle high contrast', 'switch high contrast', 'high contrast', 'enable high contrast', 'disable high contrast', 'increase contrast', 'more contrast', 'better contrast', 'higher contrast', 'contrast mode', 'toggle contrast', 'switch contrast', 'change contrast', 'enable contrast mode', 'higher contrast mode'],
    openSettings: ['open settings', 'show settings', 'display settings', 'view settings', 'go to settings', 'settings', 'preferences', 'options', 'configuration', 'setup', 'system settings', 'open options', 'show options', 'show preferences', 'open preferences', 'go to preferences', 'open config', 'open configuration'],
    openHelp: ['open help', 'show help', 'display help', 'view help', 'help', 'assistance', 'instructions', 'guide', 'manual', 'documentation', 'help guide', 'how to', 'how to use', 'usage', 'help me', 'get help', 'show guide', 'open guide', 'open manual', 'show instructions', 'view manual'],
    goToHistory: ['go to history', 'show history', 'view history', 'open history', 'display history', 'history', 'past captions', 'previous captions', 'saved captions', 'caption history', 'view saved captions', 'see history', 'check history', 'browse history', 'previous', 'past', 'saved', 'view saved', 'show saved', 'show previous'],
    readCaption: ['read caption', 'speak caption', 'read out caption', 'read the caption', 'read text', 'speak text', 'read out text', 'read the text', 'read aloud', 'speak aloud', 'narrate', 'narrate caption', 'read description', 'speak description', 'read this', 'say caption', 'say text', 'read it', 'read to me', 'speak to me'],
    nextImage: ['next image', 'next picture', 'next photo', 'go to next', 'show next', 'advance', 'forward', 'go forward', 'right', 'move right', 'move forward', 'next slide', 'next one'],
    previousImage: ['previous image', 'previous picture', 'previous photo', 'go to previous', 'show previous', 'go back', 'back', 'backward', 'left', 'move left', 'move back', 'previous slide', 'previous one'],
    // 编辑相关命令
    deleteText: ['delete text', 'delete', 'remove text', 'remove', 'clear text', 'clear', 'erase text', 'erase', 'backspace'],
    clearText: ['clear all text', 'clear all', 'erase all', 'delete all', 'remove all', 'start over', 'reset text', 'reset'],
    addText: ['add text', 'add', 'insert text', 'insert', 'type text', 'type', 'enter text', 'enter', 'input text', 'input'],
    saveEdit: ['save edit', 'save changes', 'save edits', 'confirm edit', 'confirm changes', 'confirm', 'done editing', 'done', 'finish editing', 'finish', 'complete edit', 'complete'],
    cancelEdit: ['cancel edit', 'cancel editing', 'cancel changes', 'cancel', 'discard changes', 'discard edit', 'discard', 'abort edit', 'abort', 'quit editing', 'quit']
  }
};

// 自定義鍵盤快捷鍵 hook
function useKeyboardShortcut(key, callback, deps = []) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === key && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        callback();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [key, callback, ...deps]);
}

// 色盲輔助的色彩配置
const colorBlindPalettes = {
  normal: {
    primary: '#1976d2',
    secondary: '#dc004e',
    success: '#4caf50',
    error: '#f44336',
    warning: '#ff9800',
    info: '#2196f3',
    background: '#f5f5f5',
    paper: '#ffffff',
    text: '#333333'
  },
  protanopia: {
    primary: '#0072B2', // 藍色替代紅色
    secondary: '#56B4E9', // 亮藍色
    success: '#009E73', // 藍綠色
    error: '#E69F00',  // 黃色替代紅色
    warning: '#F0E442', // 亮黃色
    info: '#0072B2',   // 藍色
    background: '#f5f5f5',
    paper: '#ffffff',
    text: '#333333'
  },
  deuteranopia: {
    primary: '#0072B2', // 藍色替代綠色
    secondary: '#CC79A7', // 粉紅色
    success: '#56B4E9', // 亮藍色替代綠色
    error: '#D55E00',  // 橙色替代紅色
    warning: '#F0E442', // 亮黃色
    info: '#0072B2',   // 藍色
    background: '#f5f5f5',
    paper: '#ffffff',
    text: '#333333'
  },
  tritanopia: {
    primary: '#E69F00', // 黃色替代藍色
    secondary: '#D55E00', // 橙色
    success: '#009E73', // 藍綠色
    error: '#CC79A7',  // 粉紅色替代紅色
    warning: '#F0E442', // 亮黃色
    info: '#0072B2',   // 藍色
    background: '#f5f5f5',
    paper: '#ffffff',
    text: '#333333'
  },
  achromatopsia: {
    primary: '#666666', // 深灰色
    secondary: '#999999', // 中灰色
    success: '#BBBBBB', // 淺灰色
    error: '#444444',  // 更深的灰色
    warning: '#AAAAAA', // 另一種灰色
    info: '#777777',   // 灰色
    background: '#f5f5f5',
    paper: '#ffffff',
    text: '#333333'
  }
};

function App() {
  // 狀態管理
  const [language, setLanguage] = useState('en'); // 默認語言：英文
  const [darkMode, setDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState(16);
  const [highContrast, setHighContrast] = useState(false);
  const [colorBlindMode, setColorBlindMode] = useState('normal');
  
  // 多图片处理相关状态
  const [selectedImages, setSelectedImages] = useState([]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [captions, setCaptions] = useState([]);
  const [originalCaptions, setOriginalCaptions] = useState([]); // 用于存储原始英文caption，便于翻译
  const [processingStates, setProcessingStates] = useState([]);
  const [isAllImagesProcessed, setIsAllImagesProcessed] = useState(true);

  const [history, setHistory] = useState([]);
  const [openSettings, setOpenSettings] = useState(false);
  const [openHelp, setOpenHelp] = useState(false);
  const [openVoiceHelp, setOpenVoiceHelp] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('info');
  const [settingsTab, setSettingsTab] = useState(0);
  
  // 歷史記錄編輯相關狀態
  const [editingHistory, setEditingHistory] = useState(null);
  const [editedCaption, setEditedCaption] = useState('');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  
  // 下載相關狀態
  const [downloadAnchorEl, setDownloadAnchorEl] = useState(null);
  const [selectedItemForDownload, setSelectedItemForDownload] = useState(null);
  const [exportFormatAnchorEl, setExportFormatAnchorEl] = useState(null);
  
  // 語音相關狀態
  const [voiceCommandEnabled, setVoiceCommandEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [textToSpeechEnabled, setTextToSpeechEnabled] = useState(true);
  const [autoReadCaption, setAutoReadCaption] = useState(true);
  const [speechRate, setSpeechRate] = useState(1);
  const [speechPitch, setSpeechPitch] = useState(1);
  const [availableVoices, setAvailableVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState('');
  const [isReading, setIsReading] = useState(false);
  const [lastErrorTime, setLastErrorTime] = useState(0);
  
  // 語音編輯相關狀態
  const [captionVoiceInputActive, setCaptionVoiceInputActive] = useState(false);
  const captionSpeechRecognitionRef = useRef(null);
  const [tempVoiceInput, setTempVoiceInput] = useState('');
  
  const fileInputRef = useRef(null);
  const speechRecognitionRef = useRef(null);
  const speechSynthesisRef = useRef(null);
  const noSpeechTimeoutRef = useRef(null);
  const editTextFieldRef = useRef(null);
  const editModeTimeoutRef = useRef(null);
  
  // 獲取當前語言的翻譯
  const t = translations[language];

  // 初始化語音合成
  useEffect(() => {
    if ('speechSynthesis' in window) {
      speechSynthesisRef.current = window.speechSynthesis;
      
      // 獲取可用的語音列表
      const updateVoices = () => {
        const voices = speechSynthesisRef.current.getVoices();
        setAvailableVoices(voices);
        
        // 根據當前語言選擇默認語音
        if (voices.length > 0) {
          let defaultVoice;
          
          if (language === 'zh-TW') {
            defaultVoice = voices.find(voice => voice.lang === 'zh-TW' || voice.lang === 'zh-HK');
          } else if (language === 'zh-CN') {
            defaultVoice = voices.find(voice => voice.lang === 'zh-CN');
          } else {
            defaultVoice = voices.find(voice => voice.lang === 'en-US' || voice.lang === 'en-GB');
          }
          
          if (defaultVoice) {
            setSelectedVoice(defaultVoice.name);
          } else {
            setSelectedVoice(voices[0].name);
          }
        }
      };
      
      // Chrome和Safari的語音列表加載方式不同
      if (speechSynthesisRef.current.onvoiceschanged !== undefined) {
        speechSynthesisRef.current.onvoiceschanged = updateVoices;
      }
      
      updateVoices();
    }
  }, [language]);

  // 初始化語音識別 - 改進以支持重複指令和不標準發音
  useEffect(() => {
    // 檢查瀏覽器是否支持語音識別
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      // 每次都創建新的語音識別實例，避免狀態累積
      if (!speechRecognitionRef.current) {
        speechRecognitionRef.current = new SpeechRecognition();
      }
      
      // 修改設置，支持重複指令
      speechRecognitionRef.current.continuous = false; // 改為單次識別模式
      speechRecognitionRef.current.interimResults = false;
      
      // 設置識別語言 - 根据当前UI语言设置
      if (language === 'zh-TW') {
        speechRecognitionRef.current.lang = 'zh-TW';
      } else if (language === 'zh-CN') {
        speechRecognitionRef.current.lang = 'zh-CN';
      } else {
        speechRecognitionRef.current.lang = 'en-US';
      }
      
      speechRecognitionRef.current.onresult = handleSpeechResult;
      speechRecognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        
        // 修改：添加错误状态管理，防止频繁显示错误
        const now = Date.now();
        if (event.error === 'no-speech') {
          // 如果是无语音输入错误，只在间隔较长时显示提示
          if (now - lastErrorTime > 5000) {
            setLastErrorTime(now);
            showSnackbar(t.voiceCommandTimeout, 'info');
          }
        } else {
          // 其他错误正常显示
          if (now - lastErrorTime > 3000) {
            setLastErrorTime(now);
            showSnackbar(t.voiceCommandError, 'error');
          }
        }
        
        setIsListening(false);
        
        // 错误后自动重新启动语音识别
        if (voiceCommandEnabled) {
          restartSpeechRecognition();
        }
      };
      
      speechRecognitionRef.current.onend = () => {
        // 識別結束後立即重新啟動，實現連續監聽
        if (isListening && voiceCommandEnabled) {
          restartSpeechRecognition();
        } else {
          setIsListening(false);
        }
      };
    }
    
    // 啟動或停止語音識別
    if (voiceCommandEnabled && !isListening && SpeechRecognition) {
      startSpeechRecognition();
    } else if (!voiceCommandEnabled && isListening && speechRecognitionRef.current) {
      speechRecognitionRef.current.stop();
      setIsListening(false);
    }
    
    // 清理函数
    return () => {
      if (speechRecognitionRef.current) {
        speechRecognitionRef.current.stop();
      }
      
      // 清理超时定时器
      if (noSpeechTimeoutRef.current) {
        clearTimeout(noSpeechTimeoutRef.current);
      }
    };
  }, [language, voiceCommandEnabled, isListening, lastErrorTime, t]);

  // 修复左右箭头键切换图片问题
  useEffect(() => {
    const handleKeyDown = (event) => {
      // 处理左右箭头键导航图片，确保不干扰其他控件
      if (selectedImages.length > 1) {
        if (event.key === 'ArrowRight' && !event.ctrlKey && !event.metaKey && 
            !(event.target instanceof HTMLInputElement) && 
            !(event.target instanceof HTMLTextAreaElement)) {
          handleNextImage();
        } else if (event.key === 'ArrowLeft' && !event.ctrlKey && !event.metaKey && 
                 !(event.target instanceof HTMLInputElement) && 
                 !(event.target instanceof HTMLTextAreaElement)) {
          handlePreviousImage();
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImages, activeImageIndex]);

  // 监控处理状态，更新是否所有图片都处理完成
  useEffect(() => {
    if (processingStates.length > 0) {
      const allProcessed = processingStates.every(state => state === false);
      setIsAllImagesProcessed(allProcessed);
      
      if (allProcessed && processingStates.length > 1) {
        showSnackbar(t.allImagesProcessed, 'success');
      }
    }
  }, [processingStates, t]);

  // 啟動語音識別
  function startSpeechRecognition() {
    if (speechRecognitionRef.current) {
      try {
        speechRecognitionRef.current.start();
        setIsListening(true);
        
        // 设置超时检测
        if (noSpeechTimeoutRef.current) {
          clearTimeout(noSpeechTimeoutRef.current);
        }
        
        // 5秒无输入后不显示错误消息
        noSpeechTimeoutRef.current = setTimeout(() => {
          // 这里故意留空，仅为了防止频繁显示错误
        }, 5000);
        
      } catch (error) {
        console.error('Failed to start speech recognition:', error);
        // 如果已經在監聽中，嘗試重新啟動
        restartSpeechRecognition();
      }
    }
  }

  // 重新啟動語音識別 - 關鍵函數，解決重複指令問題
  function restartSpeechRecognition() {
    // 確保先停止當前語音識別
    if (speechRecognitionRef.current) {
      try {
        speechRecognitionRef.current.stop();
      } catch (error) {
        console.error('Error stopping speech recognition:', error);
      }
    }
    
    // 短暫延遲後重新啟動
    setTimeout(() => {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition && voiceCommandEnabled) {
        // 創建新的語音識別實例
        speechRecognitionRef.current = new SpeechRecognition();
        speechRecognitionRef.current.continuous = false;
        speechRecognitionRef.current.interimResults = false;
        
        // 設置識別語言 - 始终与当前UI语言同步
        if (language === 'zh-TW') {
          speechRecognitionRef.current.lang = 'zh-TW';
        } else if (language === 'zh-CN') {
          speechRecognitionRef.current.lang = 'zh-CN';
        } else {
          speechRecognitionRef.current.lang = 'en-US';
        }
        
        speechRecognitionRef.current.onresult = handleSpeechResult;
        speechRecognitionRef.current.onerror = (event) => {
          console.error('Speech recognition error:', event.error);
          
          // 添加相同的错误管理逻辑
          const now = Date.now();
          if (event.error === 'no-speech') {
            if (now - lastErrorTime > 5000) {
              setLastErrorTime(now);
              showSnackbar(t.voiceCommandTimeout, 'info');
            }
          } else {
            if (now - lastErrorTime > 3000) {
              setLastErrorTime(now);
              showSnackbar(t.voiceCommandError, 'error');
            }
          }
          
          setIsListening(false);
          
          if (voiceCommandEnabled) {
            restartSpeechRecognition();
          }
        };
        
        speechRecognitionRef.current.onend = () => {
          if (voiceCommandEnabled) {
            restartSpeechRecognition();
          } else {
            setIsListening(false);
          }
        };
        
        try {
          speechRecognitionRef.current.start();
          setIsListening(true);
        } catch (error) {
          console.error('Failed to restart speech recognition:', error);
          setIsListening(false);
        }
      }
    }, 300);
  }

  // 模糊匹配函數 - 處理不標準發音
  function fuzzyMatch(phrase, input) {
    // 直接包含匹配
    if (input.includes(phrase)) {
      return true;
    }
    
    // 對於中文指令，檢查關鍵字符匹配度
    if (language.startsWith('zh')) {
      const phraseChars = phrase.split('');
      let matchCount = 0;
      
      for (const char of phraseChars) {
        if (input.includes(char)) {
          matchCount++;
        }
      }
      
      // 匹配度超過70%即可
      return matchCount >= phraseChars.length * 0.7;
    } else {
      // 對於英文指令，檢查關鍵詞匹配度
      const phraseWords = phrase.split(' ');
      const inputWords = input.split(' ');
      let matchCount = 0;
      
      for (const word of phraseWords) {
        if (word.length > 2 && inputWords.some(inputWord => inputWord.includes(word))) {
          matchCount++;
        }
      }
      
      // 關鍵詞匹配度超過60%即可
      return matchCount >= phraseWords.length * 0.6;
    }
  }

  // 更靈活的匹配函數 - 對非常不標準的發音
  function flexibleMatch(phrase, input) {
    // 對於短指令，只需匹配少量字符
    if (phrase.length < 4) {
      return input.includes(phrase.substring(0, 2));
    }
    
    // 把指令和輸入都分解為字符
    const phraseChars = phrase.replace(/\s+/g, '').split('');
    const inputChars = input.replace(/\s+/g, '').split('');
    
    // 計算共同字符
    let commonChars = 0;
    for (const char of new Set(phraseChars)) {
      if (inputChars.includes(char)) {
        commonChars++;
      }
    }
    
    // 對於短指令，匹配率需要更高
    const threshold = phrase.length < 5 ? 0.6 : 0.4;
    return commonChars / new Set(phraseChars).size >= threshold;
  }

  // 處理語音識別結果 - 改进英文命令识别和处理编辑命令
  function handleSpeechResult(event) {
    const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase().trim();
    
    console.log(`语音识别结果: "${transcript}"`); // 添加调试输出
    
    // 显示识别结果
    showSnackbar(`${t.voiceCommandRecognized} ${transcript}`, 'info');
    
    // 如果当前在编辑模式，处理编辑相关命令
    if (editingHistory !== null) {
      handleEditModeVoiceCommand(transcript);
      return;
    }
    
    // 使用模糊匹配检查命令
    let matchedCommand = false;
    const synonyms = commandSynonyms[language] || {};
    
    // 英文命令需要更严格的匹配
    if (language === 'en') {
      for (const [command, variations] of Object.entries(synonyms)) {
        // 对于英文命令，我们需要更严格的匹配
        for (const phrase of variations) {
          // 完全匹配或者是命令的开头部分
          if (transcript === phrase.toLowerCase() || 
              transcript.startsWith(phrase.toLowerCase() + ' ') ||
              (phrase.length > 5 && transcript.includes(phrase.toLowerCase()))) {
            console.log(`英文命令匹配成功: "${phrase}" -> ${command}`);
            executeCommand(command);
            matchedCommand = true;
            break;
          }
        }
        if (matchedCommand) break;
      }
    } else {
      // 中文命令继续使用原来的模糊匹配方式
      for (const [command, variations] of Object.entries(synonyms)) {
        for (const phrase of variations) {
          if (fuzzyMatch(phrase.toLowerCase(), transcript)) {
            executeCommand(command);
            matchedCommand = true;
            break;
          }
        }
        if (matchedCommand) break;
      }
      
      // 如果直接匹配失败，尝试更灵活的匹配
      if (!matchedCommand) {
        for (const [command, variations] of Object.entries(synonyms)) {
          for (const phrase of variations) {
            if (flexibleMatch(phrase.toLowerCase(), transcript)) {
              executeCommand(command);
              matchedCommand = true;
              break;
            }
          }
          if (matchedCommand) break;
        }
      }
    }
    
    if (matchedCommand) {
      showSnackbar(`${t.voiceCommandRecognized} ${transcript}`, 'success');
    }
  }

  // 处理编辑模式下的语音命令
  function handleEditModeVoiceCommand(transcript) {
    const synonyms = commandSynonyms[language] || {};
    let matchedCommand = false;
    let textToAdd = '';
    
    // 检查是否是编辑相关命令
    const editCommands = ['deleteText', 'clearText', 'saveEdit', 'cancelEdit'];
    
    for (const command of editCommands) {
      const variations = synonyms[command] || [];
      for (const phrase of variations) {
        // 英文需要更精确匹配
        if (language === 'en') {
          if (transcript === phrase.toLowerCase() || 
              transcript.startsWith(phrase.toLowerCase() + ' ') ||
              (phrase.length > 3 && transcript.includes(phrase.toLowerCase()))) {
            executeEditCommand(command);
            matchedCommand = true;
            break;
          }
        } else {
          // 中文使用模糊匹配
          if (fuzzyMatch(phrase.toLowerCase(), transcript)) {
            executeEditCommand(command);
            matchedCommand = true;
            break;
          }
        }
      }
      if (matchedCommand) break;
    }
    
    // 检查是否是添加文本命令
    if (!matchedCommand) {
      const addTextVariations = synonyms['addText'] || [];
      for (const phrase of addTextVariations) {
        if (language === 'en') {
          if (transcript.startsWith(phrase.toLowerCase() + ' ')) {
            textToAdd = transcript.substring(phrase.toLowerCase().length).trim();
            if (textToAdd) {
              setEditedCaption(prev => prev + ' ' + textToAdd);
              matchedCommand = true;
            }
            break;
          }
        } else {
          if (transcript.includes(phrase.toLowerCase())) {
            // 对于中文，尝试提取命令后面的文本
            const index = transcript.indexOf(phrase.toLowerCase()) + phrase.length;
            if (index < transcript.length) {
              textToAdd = transcript.substring(index).trim();
              if (textToAdd) {
                setEditedCaption(prev => prev + textToAdd);
                matchedCommand = true;
              }
            }
            break;
          }
        }
      }
    }
    
    // 如果不是特定命令，假设是直接添加文本
    if (!matchedCommand) {
      // 确保不包含已知的命令关键词
      const isCommand = Object.keys(synonyms).some(cmd => 
        synonyms[cmd].some(phrase => transcript.includes(phrase.toLowerCase()))
      );
      
      if (!isCommand) {
        setEditedCaption(prev => prev + ' ' + transcript);
        showSnackbar(language === 'en' ? "Text added" : "已添加文本", 'success');
      }
    }
  }

  // 执行编辑相关命令
  function executeEditCommand(command) {
    switch(command) {
      case 'deleteText':
        // 删除最后一个词或词组
        setEditedCaption(prev => {
          const words = prev.split(' ');
          if (words.length > 1) {
            return words.slice(0, -1).join(' ');
          } else {
            return '';
          }
        });
        showSnackbar(language === 'en' ? "Last word deleted" : "已删除最后一个词", 'info');
        break;
      case 'clearText':
        setEditedCaption('');
        showSnackbar(language === 'en' ? "Text cleared" : "文本已清空", 'info');
        break;
      case 'saveEdit':
        handleSaveEditHistory();
        break;
      case 'cancelEdit':
        handleCancelEditHistory();
        break;
      default:
        break;
    }
  }

  // 执行系统命令函数
  function executeCommand(command) {
    switch(command) {
      case 'uploadImage':
        handleOpenFile();
        break;
      case 'saveCaption':
        handleSaveCaption();
        break;
      case 'saveAllCaptions':
        handleSaveAllCaptions();
        break;
      case 'increaseFontSize':
        setFontSize(prev => Math.min(prev + 2, 32));
        break;
      case 'decreaseFontSize':
        setFontSize(prev => Math.max(prev - 2, 12));
        break;
      case 'toggleDarkMode':
        setDarkMode(!darkMode);
        break;
      case 'toggleHighContrast':
        setHighContrast(!highContrast);
        break;
      case 'openSettings':
        setOpenSettings(true);
        break;
      case 'openHelp':
        setOpenHelp(true);
        break;
      case 'goToHistory':
        document.getElementById('history').scrollIntoView({ behavior: 'smooth' });
        break;
      case 'readCaption':
        handleReadCaption();
        break;
      case 'nextImage':
        handleNextImage();
        break;
      case 'previousImage':
        handlePreviousImage();
        break;
      default:
        break;
    }
  }

  // 切換語音指令
  function toggleVoiceCommand() {
    if (!voiceCommandEnabled) {
      if (window.SpeechRecognition || window.webkitSpeechRecognition) {
        setVoiceCommandEnabled(true);
        showSnackbar(t.voiceCommandActive, 'success');
      } else {
        showSnackbar(t.voiceCommandNotSupported, 'error');
      }
    } else {
      setVoiceCommandEnabled(false);
      showSnackbar(t.voiceCommandInactive, 'info');
    }
  }

  // 朗讀標註文本 - 修改为读取当前选中图片的标注
  function handleReadCaption() {
    if (!textToSpeechEnabled || selectedImages.length === 0 || !captions[activeImageIndex]) return;
    
    if ('speechSynthesis' in window) {
      // 如果正在朗讀，先停止
      if (isReading) {
        speechSynthesisRef.current.cancel();
        setIsReading(false);
        return;
      }
      
      // 創建語音合成實例，使用当前图片的标注
      const utterance = new SpeechSynthesisUtterance(captions[activeImageIndex]);
      
      // 設置語速和音調
      utterance.rate = speechRate;
      utterance.pitch = speechPitch;
      
      // 設置語音
      if (selectedVoice) {
        const voice = availableVoices.find(v => v.name === selectedVoice);
        if (voice) utterance.voice = voice;
      }
      
      // 朗讀結束事件
      utterance.onend = () => {
        setIsReading(false);
      };
      
      // 開始朗讀
      setIsReading(true);
      showSnackbar(t.readingCaption, 'info');
      speechSynthesisRef.current.speak(utterance);
    }
  }

  // 測試語音
  function handleTestVoice() {
    if ('speechSynthesis' in window) {
      // 根據當前語言選擇測試句子
      let testSentence = "";
      if (language === 'zh-TW') {
        testSentence = "這是一個測試語音的句子，您聽得清楚嗎？";
      } else if (language === 'zh-CN') {
        testSentence = "这是一个测试语音的句子，您听得清楚吗？";
      } else {
        testSentence = "This is a test sentence for speech synthesis. Can you hear it clearly?";
      }
      
      const utterance = new SpeechSynthesisUtterance(testSentence);
      utterance.rate = speechRate;
      utterance.pitch = speechPitch;
      
      if (selectedVoice) {
        const voice = availableVoices.find(v => v.name === selectedVoice);
        if (voice) utterance.voice = voice;
      }
      
      speechSynthesisRef.current.speak(utterance);
    }
  }

  // 開始編輯歷史項目 - 更新为支持语音编辑
  function handleStartEditHistory(item) {
    setEditingHistory(item.id);
    setEditedCaption(item.caption);
    
    // 如果支持语音识别，自动启动语音输入
    if (textToSpeechEnabled && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
      // 延迟启动语音编辑，避免和全局语音命令冲突
      if (editModeTimeoutRef.current) {
        clearTimeout(editModeTimeoutRef.current);
      }
      
      editModeTimeoutRef.current = setTimeout(() => {
        if (editingHistory !== null) {
          startCaptionVoiceInput();
        }
      }, 1000);
    }
    
    // 当编辑框可见时，聚焦于它
    setTimeout(() => {
      if (editTextFieldRef.current) {
        editTextFieldRef.current.focus();
      }
    }, 100);
  }

  // 开始编辑说明文本的语音输入
  function startCaptionVoiceInput() {
    if (!captionVoiceInputActive && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      
      if (!captionSpeechRecognitionRef.current) {
        captionSpeechRecognitionRef.current = new SpeechRecognition();
      }
      
      // 设置语音识别参数
      captionSpeechRecognitionRef.current.continuous = true; // 连续识别
      captionSpeechRecognitionRef.current.interimResults = true; // 获取中间结果
      
      // 根据当前UI语言设置语音识别语言
      if (language === 'zh-TW') {
        captionSpeechRecognitionRef.current.lang = 'zh-TW';
      } else if (language === 'zh-CN') {
        captionSpeechRecognitionRef.current.lang = 'zh-CN';
      } else {
        captionSpeechRecognitionRef.current.lang = 'en-US';
      }
      
      // 处理识别结果
      captionSpeechRecognitionRef.current.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
            
            // 检查是否是特殊命令
            const lowercaseTranscript = transcript.toLowerCase().trim();
            const isEditCommand = checkForEditCommand(lowercaseTranscript);
            
            if (!isEditCommand) {
              // 如果不是命令，则添加文本
              setEditedCaption(prev => prev + ' ' + transcript);
            }
          } else {
            interimTranscript += transcript;
          }
        }
        
        // 显示临时输入
        if (interimTranscript) {
          setTempVoiceInput(interimTranscript);
        } else {
          setTempVoiceInput('');
        }
      };
      
      captionSpeechRecognitionRef.current.onerror = (event) => {
        console.error('Caption speech recognition error:', event.error);
        if (event.error !== 'no-speech') {
          showSnackbar(`${t.voiceCommandError}: ${event.error}`, 'warning');
        }
      };
      
      captionSpeechRecognitionRef.current.onend = () => {
        // 如果还在编辑状态，但语音识别停止了，重新启动
        if (captionVoiceInputActive && editingHistory !== null) {
          try {
            captionSpeechRecognitionRef.current.start();
          } catch (error) {
            console.error('Error restarting caption voice input:', error);
            setCaptionVoiceInputActive(false);
          }
        } else {
          setCaptionVoiceInputActive(false);
        }
      };
      
      // 开始语音识别
      try {
        captionSpeechRecognitionRef.current.start();
        setCaptionVoiceInputActive(true);
        showSnackbar(t.voiceInputStarted, 'info');
      } catch (error) {
        console.error('Failed to start caption speech recognition:', error);
        showSnackbar(language === 'en' ? "Failed to start voice input" : "启动语音输入失败", 'error');
      }
    }
  }

  // 检查是否是编辑命令
  function checkForEditCommand(transcript) {
    const synonyms = commandSynonyms[language] || {};
    
    // 检查是否是编辑相关命令
    const editCommands = ['deleteText', 'clearText', 'saveEdit', 'cancelEdit'];
    
    for (const command of editCommands) {
      const variations = synonyms[command] || [];
      for (const phrase of variations) {
        if (language === 'en') {
          if (transcript === phrase.toLowerCase() || 
              transcript.startsWith(phrase.toLowerCase() + ' ')) {
            executeEditCommand(command);
            return true;
          }
        } else {
          if (fuzzyMatch(phrase.toLowerCase(), transcript)) {
            executeEditCommand(command);
            return true;
          }
        }
      }
    }
    
    return false;
  }

  // 停止编辑说明文本的语音输入
  function stopCaptionVoiceInput() {
    if (captionSpeechRecognitionRef.current) {
      try {
        captionSpeechRecognitionRef.current.stop();
      } catch (error) {
        console.error('Error stopping caption speech recognition:', error);
      }
    }
    setCaptionVoiceInputActive(false);
    setTempVoiceInput('');
  }

  // 保存編輯後的歷史項目
  function handleSaveEditHistory() {
    if (editingHistory) {
      stopCaptionVoiceInput();
      
      // 更新歷史記錄
      setHistory(prevHistory => 
        prevHistory.map(item => 
          item.id === editingHistory 
            ? { ...item, caption: editedCaption } 
            : item
        )
      );
      
      // 重置編輯狀態
      setEditingHistory(null);
      setEditedCaption('');
      setTempVoiceInput('');
      
      // 顯示成功提示
      showSnackbar(t.captionEdited, 'success');
      
      // 清除编辑模式超时引用
      if (editModeTimeoutRef.current) {
        clearTimeout(editModeTimeoutRef.current);
        editModeTimeoutRef.current = null;
      }
    }
  }

  // 取消編輯
  function handleCancelEditHistory() {
    stopCaptionVoiceInput();
    setEditingHistory(null);
    setEditedCaption('');
    setTempVoiceInput('');
    
    // 清除编辑模式超时引用
    if (editModeTimeoutRef.current) {
      clearTimeout(editModeTimeoutRef.current);
      editModeTimeoutRef.current = null;
    }
  }

  // 刪除歷史記錄項目
  function handleDeleteHistory(item) {
    setItemToDelete(item);
    setDeleteConfirmOpen(true);
  }

  // 確認刪除歷史記錄項目
  function handleConfirmDelete() {
    if (itemToDelete) {
      setHistory(prevHistory => prevHistory.filter(item => item.id !== itemToDelete.id));
      showSnackbar(t.deleteSuccess, 'success');
      setItemToDelete(null);
    }
    setDeleteConfirmOpen(false);
  }

  // 取消刪除
  function handleCancelDelete() {
    setDeleteConfirmOpen(false);
    setItemToDelete(null);
  }

  // 添加匯出全部captions的函數
  function exportAllCaptions() {
    if (history.length === 0) {
      showSnackbar(t.noHistory, 'warning');
      return;
    }

    // 創建匯出文本
    let exportText = `${t.appTitle} - ${t.history}\n\n`;
    
    history.forEach((item, index) => {
      exportText += `--- Caption ${index + 1} ---\n`;
      exportText += `${t.timestamp || '時間'}: ${item.timestamp}\n`;
      exportText += `${t.generatedCaption}: ${item.caption}\n\n`;
    });
    
    // 創建Blob對象
    const blob = new Blob([exportText], { type: 'text/plain' });
    
    // 創建下載鏈接
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `captions_export_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showSnackbar('所有標註已導出', 'success');
  }

  // 匯出全部標註為HTML
  function exportAllCaptionsAsHTML() {
    if (history.length === 0) {
      showSnackbar(t.noHistory, 'warning');
      return;
    }
    
    // 創建HTML內容
    let html = `
      <!DOCTYPE html>
      <html lang="${language}">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${t.appTitle} - ${t.history}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: ${darkMode ? '#ffffff' : '#333333'};
            background-color: ${darkMode ? '#121212' : '#f5f5f5'};
            max-width: 900px;
            margin: 0 auto;
            padding: 20px;
          }
          h1, h2 {
            color: ${colorBlindPalettes[colorBlindMode].primary};
          }
          .item {
            margin-bottom: 40px;
            border-bottom: 1px solid #ddd;
            padding-bottom: 20px;
          }
          .image-container {
            text-align: center;
            margin-bottom: 20px;
          }
          img {
            max-width: 100%;
            max-height: 300px;
            border: 1px solid #ccc;
          }
          .caption {
            font-size: ${fontSize}px;
            margin-top: 20px;
            padding: 15px;
            background-color: ${darkMode ? '#1e1e1e' : '#ffffff'};
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          .timestamp {
            color: gray;
            font-size: smaller;
            text-align: right;
          }
        </style>
      </head>
      <body>
        <h1>${t.appTitle} - ${t.history}</h1>
    `;
    
    // 添加每個歷史項目
    history.forEach((item, index) => {
      html += `
        <div class="item">
          <h2>${t.generatedCaption} ${index + 1}</h2>
          <div class="image-container">
            <img src="${item.imageUrl}" alt="${t.uploadImage}" />
          </div>
          <div class="caption">
            <p>${item.caption}</p>
          </div>
          <p class="timestamp">${item.timestamp}</p>
        </div>
      `;
    });
    
    html += `
      </body>
      </html>
    `;
    
    // 創建Blob對象並下載
    const blob = new Blob([html], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `all_captions_${new Date().toISOString().slice(0, 10)}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showSnackbar(t.downloadHTML + ' ' + t.completed, 'success');
  }

  // 匯出全部標註為PDF
  function exportAllCaptionsAsPDF() {
    if (history.length === 0) {
      showSnackbar(t.noHistory, 'warning');
      return;
    }
    
    // 顯示加載提示
    showSnackbar(t.processingImage, 'info');
    
    // 創建一個用於生成PDF的容器
    const element = document.createElement('div');
    element.style.width = '100%';
    element.style.padding = '20px';
    
    let content = `
      <h1 style="color: ${colorBlindPalettes[colorBlindMode].primary};">${t.appTitle} - ${t.history}</h1>
    `;
    
    // 添加每個歷史項目
    history.forEach((item, index) => {
      content += `
        <div style="margin-bottom: 40px; border-bottom: 1px solid #ddd; padding-bottom: 20px;">
          <h2 style="color: ${colorBlindPalettes[colorBlindMode].primary};">${t.generatedCaption} ${index + 1}</h2>
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="${item.imageUrl}" alt="${t.uploadImage}" style="max-width: 100%; max-height: 250px;" />
          </div>
          <div style="font-size: ${fontSize}px; margin-top: 20px; padding: 15px; background-color: ${darkMode ? '#1e1e1e' : '#ffffff'}; border-radius: 8px; color: ${darkMode ? '#ffffff' : '#333333'};">
            <p>${item.caption}</p>
          </div>
          <p style="color: gray; font-size: smaller; text-align: right;">${item.timestamp}</p>
        </div>
      `;
    });
    
    element.innerHTML = content;
    document.body.appendChild(element);
    
    // 確保 DOM 已正確渲染
    setTimeout(() => {
      const options = {
        margin: 10,
        filename: `all_captions_${new Date().toISOString().slice(0, 10)}.pdf`,
        image: { type: 'jpeg', quality: 0.95 },
        html2canvas: { 
          scale: 2,
          useCORS: true,
          logging: true 
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };
      
      html2pdf()
        .from(element)
        .set(options)
        .save()
        .then(() => {
          document.body.removeChild(element);
          showSnackbar(t.downloadPDF + ' ' + t.completed, 'success');
        })
        .catch(err => {
          console.error('PDF generation error:', err);
          document.body.removeChild(element);
          showSnackbar(t.pdfGenerationError, 'error');
          exportAllCaptionsAsHTML();
        });
    }, 500);
  }

  // 添加新的函數，處理匯出格式選擇
  function handleExportAllCaptions(event) {
    setExportFormatAnchorEl(event.currentTarget);
  }

  // 下載為 HTML
  function downloadAsHTML(item) {
    const html = `
      <!DOCTYPE html>
      <html lang="${language}">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${t.appTitle}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: ${darkMode ? '#ffffff' : '#333333'};
            background-color: ${darkMode ? '#121212' : '#f5f5f5'};
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
          }
          h1 {
            color: ${colorBlindPalettes[colorBlindMode].primary};
          }
          .image-container {
            text-align: center;
            margin-bottom: 20px;
          }
          img {
            max-width: 100%;
            max-height: 500px;
            border: 1px solid #ccc;
          }
          .caption {
            font-size: ${fontSize}px;
            margin-top: 20px;
            padding: 15px;
            background-color: ${darkMode ? '#1e1e1e' : '#ffffff'};
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          .timestamp {
            color: gray;
            font-size: smaller;
            text-align: right;
          }
        </style>
      </head>
      <body>
        <h1>${t.generatedCaption}</h1>
        <div class="image-container">
          <img src="${item.imageUrl}" alt="${t.uploadImage}" />
        </div>
        <div class="caption">
          <p>${item.caption}</p>
        </div>
        <p class="timestamp">${item.timestamp}</p>
      </body>
      </html>
    `;
    
    // 創建一個 Blob 對象
    const blob = new Blob([html], { type: 'text/html' });
    
    // 創建一個臨時鏈接並點擊以觸發下載
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `caption_${new Date().toISOString().replace(/:/g, '-')}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showSnackbar(t.downloadHTML + ' ' + t.completed, 'success');
  }

  // 修復 PDF 下載功能
  function downloadAsPDF(item) {
    // 確保 DOM 被正確讀取
    const element = document.createElement('div');
    element.innerHTML = `
      <div style="font-family: Arial, sans-serif; padding: 20px; width: 100%; max-width: 800px;">
        <h1 style="color: ${colorBlindPalettes[colorBlindMode].primary};">${t.generatedCaption}</h1>
        <div style="text-align: center; margin-bottom: 20px;">
          <img src="${item.imageUrl}" alt="${t.uploadImage}" style="max-width: 100%; max-height: 400px; object-fit: contain;" />
        </div>
        <div style="font-size: ${fontSize}px; margin-top: 20px; padding: 15px; background-color: ${darkMode ? '#1e1e1e' : '#ffffff'}; border-radius: 8px; color: ${darkMode ? '#ffffff' : '#333333'};">
          <p>${item.caption}</p>
        </div>
        <p style="color: gray; font-size: smaller; text-align: right;">${item.timestamp}</p>
      </div>
    `;
    
    document.body.appendChild(element);
    
    // 使用 setTimeout 確保 DOM 已正確渲染
    setTimeout(() => {
      // 配置選項
      const options = {
        margin: 10,
        filename: `caption_${new Date().toISOString().replace(/:/g, '-')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
          scale: 2,
          useCORS: true,
          logging: true
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };
      
      // 使用 html2pdf 生成 PDF
      html2pdf()
        .from(element)
        .set(options)
        .save()
        .then(() => {
          document.body.removeChild(element);
          showSnackbar(t.downloadPDF + ' ' + t.completed, 'success');
        })
        .catch(err => {
          console.error('PDF generation error:', err);
          document.body.removeChild(element);
          showSnackbar(t.pdfGenerationError, 'error');
          downloadAsHTML(item);
        });
    }, 500);
  }

  // 定義主題
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: highContrast 
          ? '#0050FF' 
          : colorBlindPalettes[colorBlindMode].primary,
      },
      secondary: {
        main: highContrast 
          ? '#FF9100' 
          : colorBlindPalettes[colorBlindMode].secondary,
      },
      success: {
        main: highContrast 
          ? '#00CC00' 
          : colorBlindPalettes[colorBlindMode].success,
      },
      error: {
        main: highContrast 
          ? '#FF0000' 
          : colorBlindPalettes[colorBlindMode].error,
      },
      warning: {
        main: colorBlindPalettes[colorBlindMode].warning,
      },
      info: {
        main: colorBlindPalettes[colorBlindMode].info,
      },
      background: {
        default: darkMode ? '#121212' : colorBlindPalettes[colorBlindMode].background,
        paper: darkMode ? '#1e1e1e' : colorBlindPalettes[colorBlindMode].paper,
      },
      text: {
        primary: highContrast 
          ? (darkMode ? '#FFFFFF' : '#000000') 
          : (darkMode ? '#e0e0e0' : colorBlindPalettes[colorBlindMode].text),
      },
    },
    typography: {
      fontSize: fontSize,
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontSize: `${fontSize * 2.5}px`,
        fontWeight: 500,
      },
      h2: {
        fontSize: `${fontSize * 2}px`,
        fontWeight: 500,
      },
      h3: {
        fontSize: `${fontSize * 1.75}px`,
        fontWeight: 500,
      },
      h4: {
        fontSize: `${fontSize * 1.5}px`,
        fontWeight: 500,
      },
      h5: {
        fontSize: `${fontSize * 1.25}px`,
        fontWeight: 500,
      },
      h6: {
        fontSize: `${fontSize * 1.1}px`,
        fontWeight: 500,
      },
      body1: {
        fontSize: `${fontSize}px`,
      },
      body2: {
        fontSize: `${fontSize * 0.9}px`,
      },
      button: {
        fontSize: `${fontSize}px`,
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '8px',
            textTransform: 'none',
            padding: '8px 16px',
            fontWeight: 600,
          },
          containedPrimary: {
            boxShadow: 'none',
            '&:hover': {
              boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.2)',
            },
          },
        },
      },
      MuiLink: {
        styleOverrides: {
          root: {
            textDecoration: 'underline',
            fontWeight: 500,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: '12px',
          },
        },
      },
    },
  });

  // 鍵盤快捷鍵設置
  useKeyboardShortcut('o', handleOpenFile, []);
  useKeyboardShortcut('s', handleSaveCaption, [captions, activeImageIndex]);
  useKeyboardShortcut('S', handleSaveAllCaptions, [captions, selectedImages]);
  useKeyboardShortcut(',', () => setOpenSettings(true), []);
  useKeyboardShortcut('?', () => setOpenHelp(true), []);
  useKeyboardShortcut('+', () => setFontSize(prev => Math.min(prev + 2, 32)), []);
  useKeyboardShortcut('-', () => setFontSize(prev => Math.max(prev - 2, 12)), []);
  useKeyboardShortcut('v', toggleVoiceCommand, [voiceCommandEnabled]);
  useKeyboardShortcut('r', handleReadCaption, [captions, activeImageIndex, textToSpeechEnabled]);

  // 实现可靠的翻译函数
  async function translateCaption(text, targetLang) {
    if (!text) return "";
    
    // 如果已经是目标语言，无需翻译（简单检测）
    if (targetLang === 'en') {
      return text;
    }
    
    try {
      showSnackbar(t.translating, 'info');
      
      // 在实际应用中，这里应该调用后端翻译API
      // 这是模拟的翻译结果
      let result = text;
      
      // 简单模拟翻译延迟
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (targetLang === 'zh-TW') {
        // 模拟翻译成繁体中文
        if (text.includes("image") || text.includes("picture")) {
          result = text.replace(/image|picture/g, "圖像")
                       .replace(/shows|displaying|contains/g, "顯示")
                       .replace(/a |an /g, "一個");
        }
      } else if (targetLang === 'zh-CN') {
        // 模拟翻译成简体中文
        if (text.includes("image") || text.includes("picture")) {
          result = text.replace(/image|picture/g, "图像")
                       .replace(/shows|displaying|contains/g, "显示")
                       .replace(/a |an /g, "一个");
        }
      }
      
      // 实际应用中，应该通过API获取翻译结果
      // 例如:
      // const response = await fetch('http://localhost:5000/api/translate', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ text, targetLang }),
      // });
      // const data = await response.json();
      // return data.translatedText;
      
      showSnackbar(t.translationSucceeded, 'success');
      return result;
    } catch (error) {
      console.error('Error translating text:', error);
      showSnackbar(t.translationFailed, 'error');
      
      // 如果翻译失败，返回原文
      return text;
    }
  }

  function handleImageUpload(event) {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    // 清空当前的图片和标注状态
    setSelectedImages([]);
    setCaptions([]);
    setOriginalCaptions([]);
    setProcessingStates([]);
    setActiveImageIndex(0);
    setIsAllImagesProcessed(false);
    
    // 显示加载提示
    showSnackbar(t.processingImage, 'info');
    
    // 转换文件列表为数组
    const fileArray = Array.from(files).filter(file => file && file.type.match('image.*'));
    
    // 如果没有有效图片文件，直接返回
    if (fileArray.length === 0) {
      showSnackbar("没有有效的图像文件", 'error');
      return;
    }
    
    // 先加载图片预览
    Promise.all(fileArray.map(file => loadImagePreview(file)))
      .then(imageUrls => {
        // 更新预览图片显示
        setSelectedImages(imageUrls.filter(url => url !== null));
        
        // 初始化处理状态和caption数组
        const processingArray = new Array(imageUrls.length).fill(true);
        setProcessingStates(processingArray);
        setCaptions(new Array(imageUrls.length).fill(''));
        setOriginalCaptions(new Array(imageUrls.length).fill(''));
        
        // 显示多图片上传提示
        if (imageUrls.length > 1) {
          const message = t.multipleImagesUploaded.replace('{count}', imageUrls.length);
          showSnackbar(message, 'info');
        }
        
        // 串行处理图片，确保顺序正确（重要改进）
        processImagesSequentially(fileArray, imageUrls);
      })
      .catch(error => {
        console.error("加载图片预览失败:", error);
        showSnackbar("加载图片预览失败", 'error');
      });
    
    // 重置input值，允许再次选择相同文件
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  // 加载图片预览的辅助函数
function loadImagePreview(file) {
  return new Promise((resolve) => {
    if (!file || !file.type.match('image.*')) {
      resolve(null);
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      resolve(e.target.result);
    };
    reader.onerror = () => {
      console.error("读取文件失败:", file.name);
      resolve(null); // 即使读取失败也继续处理其他图片
    };
    reader.readAsDataURL(file);
  });
}

// 串行处理图片，确保按照正确顺序处理
async function processImagesSequentially(files, imageUrls) {
  // 保存当前处理结果的数组
  const captionResults = new Array(files.length).fill('');
  const originalResults = new Array(files.length).fill('');
  const processedStates = new Array(files.length).fill(true);
  
  // 依次处理每张图片
  for (let i = 0; i < files.length; i++) {
    // 只处理有效的图片
    if (imageUrls[i] !== null) {
      try {
        // 处理单张图片并等待结果返回
        const result = await processImageCaptionPromise(files[i], i);
        
        // 保存原始英文标注
        originalResults[i] = result.originalCaption;
        
        // 根据当前语言翻译标注
        let translatedCaption = result.originalCaption;
        if (language !== 'en') {
          try {
            translatedCaption = await translateCaption(result.originalCaption, language);
          } catch (translationError) {
            console.error('Translation error:', translationError);
            translatedCaption = result.originalCaption;
          }
        }
        
        // 更新结果数组
        captionResults[i] = translatedCaption;
        processedStates[i] = false; // 标记为处理完成
        
        // 更新状态，每张图片处理完就更新一次
        setCaptions([...captionResults]);
        setOriginalCaptions([...originalResults]);
        setProcessingStates([...processedStates]);
        
        // 如果是当前查看的图片，自动朗读
        if (i === 0 && textToSpeechEnabled && autoReadCaption) {
          readTextAloud(translatedCaption);
        }
      } catch (error) {
        console.error(`处理图片 ${i+1} 失败:`, error);
        // 设置错误标记但继续处理其他图片
        processedStates[i] = false;
        captionResults[i] = `[处理出错] ${error.message}`;
        originalResults[i] = `[Error] ${error.message}`;
        
        setCaptions([...captionResults]);
        setOriginalCaptions([...originalResults]);
        setProcessingStates([...processedStates]);
      }
    }
  }
  
  // 所有图片处理完成
  setIsAllImagesProcessed(true);
  showSnackbar(t.allImagesProcessed, 'success');
}

// 将每张图片的处理封装为Promise，便于await使用
function processImageCaptionPromise(file, index) {
  return new Promise(async (resolve, reject) => {
    try {
      // 建立FormData对象来传送到后端
      const formData = new FormData();
      formData.append('image', file);
      formData.append('index', index.toString()); // 明确传递图片索引
      
      // 设置超时处理
      const timeout = setTimeout(() => {
        reject(new Error('请求超时'));
      }, 30000); // 30秒超时
      
      // 发送API请求
      const response = await fetch('http://localhost:5000/api/caption', {
        method: 'POST',
        body: formData,
      });
      
      // 清除超时计时器
      clearTimeout(timeout);
      
      if (!response.ok) {
        throw new Error(`HTTP错误: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        // 获取原始英文标注
        const originalCaption = data.caption;
        
        // 返回结果，不在这里翻译，而是在外层统一处理
        resolve({
          originalCaption,
          index // 返回原始索引确保对应关系
        });
        
      } else {
        throw new Error(data.error || '图像处理失败');
      }
    } catch (error) {
      console.error('处理图像过程中发生错误:', error);
      
      // 使用备用方案生成模拟标注
      try {
        let originalCaption = "This is an automatically generated caption for a demo image. In a real application, this would be generated by a Python model on the backend.";
        
        // 在备用方案中也提供索引信息
        resolve({
          originalCaption,
          index // 保持索引一致
        });
      } catch (fallbackError) {
        // 如果备用方案也失败，则彻底拒绝
        reject(error);
      }
    }
  });
}
// 帮助函数：朗读文本
function readTextAloud(text) {
  if (!textToSpeechEnabled || !text) return;
  
  if ('speechSynthesis' in window) {
    // 停止当前正在播放的语音
    if (isReading && speechSynthesisRef.current) {
      speechSynthesisRef.current.cancel();
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = speechRate;
    utterance.pitch = speechPitch;
    
    if (selectedVoice) {
      const voice = availableVoices.find(v => v.name === selectedVoice);
      if (voice) utterance.voice = voice;
    }
    
    speechSynthesisRef.current.speak(utterance);
    setIsReading(true);
    
    utterance.onend = () => {
      setIsReading(false);
    };
  }
}

// 更可靠的翻译函数实现
async function translateCaption(text, targetLang) {

    return text;
   
    // 在真实应用中，这里应该调用后端翻译API
    // 例如：
    // const response = await fetch('http://localhost:5000/api/translate', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ text, targetLang }),
    // });
    // const data = await response.json();
    // return data.translatedText;
      
}

// 處理打開文件選擇器
function handleOpenFile() {
  console.log("Opening file selector...");
  
  if (fileInputRef.current) {
    fileInputRef.current.click();
    console.log("File selector clicked");
  } else {
    console.error("File input reference is null");
    // 如果引用丢失，我们可以尝试通过ID选择元素
    const fileInput = document.getElementById('global-image-upload');
    if (fileInput) {
      fileInput.click();
      console.log("File selector clicked via ID");
    } else {
      console.error("Could not find file input element");
    }
  }
}

// 处理保存当前图片的标注
function handleSaveCaption() {
  if (selectedImages.length === 0 || !captions[activeImageIndex]) {
    showSnackbar(t.noCaptionToSave, 'warning');
    return;
  }
  
  const newItem = {
    id: Date.now(),
    imageUrl: selectedImages[activeImageIndex],
    caption: captions[activeImageIndex],
    timestamp: new Date().toLocaleString(),
  };
  
  setHistory([newItem, ...history]);
  showSnackbar(t.captionSaved, 'success');
}

// 处理保存所有图片的标注
function handleSaveAllCaptions() {
  if (selectedImages.length === 0 || !isAllImagesProcessed) {
    showSnackbar(t.waitingForAllImages, 'warning');
    return;
  }
  
  // 检查是否有有效的标注可保存
  const validCaptions = captions.filter(caption => caption && caption.trim().length > 0);
  if (validCaptions.length === 0) {
    showSnackbar(t.noCaptionToSave, 'warning');
    return;
  }
  
  // 为每个有效的图片和标注创建历史项目
  const newHistoryItems = [];
  for (let i = 0; i < selectedImages.length; i++) {
    if (captions[i] && captions[i].trim().length > 0) {
      newHistoryItems.push({
        id: Date.now() + i, // 确保每个ID都不同
        imageUrl: selectedImages[i],
        caption: captions[i],
        timestamp: new Date().toLocaleString(),
      });
    }
  }
  
  setHistory([...newHistoryItems, ...history]);
  showSnackbar(t.allCaptionsSaved, 'success');
}

function showSnackbar(message, severity = 'info') {
  setSnackbarMessage(message);
  setSnackbarSeverity(severity);
  setSnackbarOpen(true);
}

function closeSnackbar() {
  setSnackbarOpen(false);
}

// 更新语言设置并自动翻译所有标注
async function handleChangeLanguage(event) {
  const newLanguage = event.target.value;
  setLanguage(newLanguage);
  
  // 更新语音识别语言
  if (speechRecognitionRef.current) {
    if (newLanguage === 'zh-TW') {
      speechRecognitionRef.current.lang = 'zh-TW';
    } else if (newLanguage === 'zh-CN') {
      speechRecognitionRef.current.lang = 'zh-CN';
    } else {
      speechRecognitionRef.current.lang = 'en-US';
    }
  }
  
  // 如果在编辑状态，也更新编辑语音输入语言
  if (captionSpeechRecognitionRef.current && captionVoiceInputActive) {
    if (newLanguage === 'zh-TW') {
      captionSpeechRecognitionRef.current.lang = 'zh-TW';
    } else if (newLanguage === 'zh-CN') {
      captionSpeechRecognitionRef.current.lang = 'zh-CN';
    } else {
      captionSpeechRecognitionRef.current.lang = 'en-US';
    }
    
    // 重启语音识别以应用新语言
    stopCaptionVoiceInput();
    setTimeout(() => {
      if (editingHistory !== null) {
        startCaptionVoiceInput();
      }
    }, 500);
  }
  
  // 翻译所有当前图片的标注
  if (originalCaptions.length > 0) {
    // 显示翻译状态
    showSnackbar(t.translating, 'info');
    
    // 如果是英文，直接使用原始标注
    if (newLanguage === 'en') {
      setCaptions([...originalCaptions]);
      showSnackbar(t.translationSucceeded, 'success');
    } else {
      // 对每个原始标注进行翻译
      const translatedCaptions = [...captions];
      
      for (let i = 0; i < originalCaptions.length; i++) {
        if (originalCaptions[i] && !originalCaptions[i].startsWith('[Error]')) {
          try {
            translatedCaptions[i] = await translateCaption(originalCaptions[i], newLanguage);
          } catch (error) {
            console.error('Translation error:', error);
            // 如果翻译失败，使用原始标注
            translatedCaptions[i] = originalCaptions[i];
          }
        }
      }
      
      setCaptions(translatedCaptions);
    }
  }
}

function handleChangeColorBlindMode(event) {
  setColorBlindMode(event.target.value);
}

function handleSettingsTabChange(event, newValue) {
  setSettingsTab(newValue);
}
// 更可靠的翻译函数实现
async function translateCaption(text, targetLang) {
  if (!text) return "";
  
  // 如果已经是目标语言（英文），无需翻译
  if (targetLang === 'en') {
    return text;
  }
  
  try {
    showSnackbar(t.translating, 'info');
    
    // 确定目标语言代码
    const tl = targetLang === 'zh-TW' ? 'zh-TW' : 'zh-CN';
    
    // 使用 Google Translate API
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${tl}&dt=t&q=${encodeURIComponent(text)}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('Translation API request failed');
    }
    
    const data = await response.json();
    
    // 解析翻译结果
    // Google API 返回的结构是一个嵌套数组，我们需要提取翻译文本
    let translatedText = '';
    if (data && data[0]) {
      // 合并所有翻译片段
      translatedText = data[0]
        .filter(chunk => chunk[0])
        .map(chunk => chunk[0])
        .join('');
    }
    
    if (!translatedText) {
      throw new Error('Empty translation result');
    }
    
    showSnackbar(t.translationSucceeded, 'success');
    return translatedText;
  } catch (error) {
    console.error('Error translating text:', error);
    showSnackbar(t.translationFailed, 'error');
    
    // 如果翻译失败，返回原文
    return text;
  }
}
// 下一张图片
function handleNextImage() {
  if (selectedImages.length <= 1) return;
  
  // 停止当前正在播放的语音
  if (isReading && speechSynthesisRef.current) {
    speechSynthesisRef.current.cancel();
    setIsReading(false);
  }
  
  const nextIndex = (activeImageIndex + 1) % selectedImages.length;
  setActiveImageIndex(nextIndex);
  
  // 如果设置了自动朗读，播放新图片的标注
  if (textToSpeechEnabled && autoReadCaption && captions[nextIndex]) {
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(captions[nextIndex]);
      utterance.rate = speechRate;
      utterance.pitch = speechPitch;
      
      if (selectedVoice) {
        const voice = availableVoices.find(v => v.name === selectedVoice);
        if (voice) utterance.voice = voice;
      }
      
      speechSynthesisRef.current.speak(utterance);
      setIsReading(true);
      
      utterance.onend = () => {
        setIsReading(false);
      };
    }, 500);
  }
}

// 上一张图片
function handlePreviousImage() {
  if (selectedImages.length <= 1) return;
  
  // 停止当前正在播放的语音
  if (isReading && speechSynthesisRef.current) {
    speechSynthesisRef.current.cancel();
    setIsReading(false);
  }
  
  const prevIndex = (activeImageIndex - 1 + selectedImages.length) % selectedImages.length;
  setActiveImageIndex(prevIndex);
  
  // 如果设置了自动朗读，播放新图片的标注
  if (textToSpeechEnabled && autoReadCaption && captions[prevIndex]) {
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(captions[prevIndex]);
      utterance.rate = speechRate;
      utterance.pitch = speechPitch;
      
      if (selectedVoice) {
        const voice = availableVoices.find(v => v.name === selectedVoice);
        if (voice) utterance.voice = voice;
      }
      
      speechSynthesisRef.current.speak(utterance);
      setIsReading(true);
      
      utterance.onend = () => {
        setIsReading(false);
      };
    }, 500);
  }
}

// CSS Filter 用於模擬色盲
const colorBlindFilter = () => {
  switch(colorBlindMode) {
    case 'protanopia':
      return 'sepia(0.5) hue-rotate(320deg) saturate(0.8)';
    case 'deuteranopia':
      return 'sepia(0.5) hue-rotate(350deg) saturate(0.8)';
    case 'tritanopia':
      return 'hue-rotate(220deg) saturate(0.85)';
    case 'achromatopsia':
      return 'grayscale(1)';
    default:
      return 'none';
  }
};

// 全局樣式 (用於色盲模擬)
useEffect(() => {
  if (colorBlindMode !== 'normal') {
    // 這裡只為預覽色盲效果
    document.documentElement.style.filter = colorBlindFilter();
  } else {
    document.documentElement.style.filter = 'none';
  }
  
  return () => {
    document.documentElement.style.filter = 'none';
  };
}, [colorBlindMode]);

return (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    
    {/* 添加一个始终存在的隐藏文件输入元素 */}
    <input
      accept="image/*"
      style={{ display: 'none' }}
      id="global-image-upload"
      type="file"
      ref={fileInputRef}
      onChange={handleImageUpload}
      multiple // 启用多图片上传
    />
    
    {/* 頂部導航欄 */}
    <AppBar position="static" color="primary" elevation={0} sx={{ mb: 2 }}>
      <Toolbar>
        <Typography variant="h6" component="h1" sx={{ flexGrow: 1 }}>
          <AccessibilityNew sx={{ mr: 1, verticalAlign: 'middle' }} />
          {t.appTitle}
        </Typography>
        
        <Tooltip title={`${t.fontSize} +`}>
          <IconButton color="inherit" aria-label={`${t.fontSize} +`} onClick={() => setFontSize(prev => Math.min(prev + 2, 32))}>
            <ZoomIn />
          </IconButton>
        </Tooltip>
        
        <Tooltip title={`${t.fontSize} -`}>
          <IconButton color="inherit" aria-label={`${t.fontSize} -`} onClick={() => setFontSize(prev => Math.max(prev - 2, 12))}>
            <ZoomOut />
          </IconButton>
        </Tooltip>
        
        <Tooltip title={t.language}>
          <IconButton 
            color="inherit" 
            aria-label={t.language} 
            onClick={() => {setSettingsTab(2); setOpenSettings(true);}}
          >
            <Translate />
          </IconButton>
        </Tooltip>
        
        <Tooltip title={t.voiceCommand}>
          <IconButton 
            color="inherit" 
            aria-label={t.voiceCommand} 
            onClick={toggleVoiceCommand}
          >
            {isListening ? <Badge color="error" variant="dot"><Mic /></Badge> : <MicOff />}
          </IconButton>
        </Tooltip>
        
        <Tooltip title={t.settings}>
          <IconButton color="inherit" aria-label={t.settings} onClick={() => setOpenSettings(true)}>
            <Settings />
          </IconButton>
        </Tooltip>
        
        <Tooltip title={t.helpGuide}>
          <IconButton color="inherit" aria-label={t.helpGuide} onClick={() => setOpenHelp(true)}>
            <Help />
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>

    <Container maxWidth="lg">
      <Grid container spacing={3}>
        {/* 左側邊欄 */}
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 2, mb: 3 }} elevation={3}>
            <Typography variant="h6" component="h2" gutterBottom>
              <Home sx={{ mr: 1, verticalAlign: 'middle' }} />
              {t.mainFeatures}
            </Typography>
            <List>
              <ListItem button component="a" href="#" onClick={handleOpenFile}>
                <ListItemIcon>
                  <CloudUpload />
                </ListItemIcon>
                <ListItemText 
                  primary={t.uploadImage} 
                  secondary="Ctrl+O"
                />
              </ListItem>
              <ListItem button component="a" href="#" onClick={handleSaveCaption} disabled={selectedImages.length === 0}>
                <ListItemIcon>
                  <Save />
                </ListItemIcon>
                <ListItemText 
                  primary={t.saveCaption} 
                  secondary="Ctrl+S"
                />
              </ListItem>
              {selectedImages.length > 1 && (
                <ListItem button component="a" href="#" onClick={handleSaveAllCaptions} disabled={!isAllImagesProcessed}>
                  <ListItemIcon>
                    <SaveAlt />
                  </ListItemIcon>
                  <ListItemText 
                    primary={t.saveAllCaptions} 
                    secondary="Ctrl+Shift+S"
                  />
                </ListItem>
              )}
              <ListItem button component="a" href="#history">
                <ListItemIcon>
                  <History />
                </ListItemIcon>
                <ListItemText primary={t.history} />
              </ListItem>
            </List>
          </Paper>
          
          <Paper sx={{ p: 2, mb: 3 }} elevation={3}>
            <Typography variant="h6" component="h2" gutterBottom>
              <TextFields sx={{ mr: 1, verticalAlign: 'middle' }} />
              {t.accessibilitySettings}
            </Typography>
            <Box sx={{ mb: 2 }}>
              <Typography id="font-size-slider" gutterBottom>
                {t.fontSize}: {fontSize}px
              </Typography>
              <Slider
                aria-labelledby="font-size-slider"
                value={fontSize}
                onChange={(e, newValue) => setFontSize(newValue)}
                min={12}
                max={32}
                step={2}
                marks
                valueLabelDisplay="auto"
              />
            </Box>
            
            <FormControlLabel
              control={
                <Switch
                  checked={darkMode}
                  onChange={() => setDarkMode(!darkMode)}
                  name="darkMode"
                  color="primary"
                />
              }
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                  <Typography>{t.darkMode}</Typography>
                  {darkMode && (
                    <Chip
                      size="small"
                      label={t.suitableForLowVision}
                      color="secondary"
                      sx={{ 
                        ml: 1, 
                        mt: 0.5,
                        maxWidth: { xs: '100%', sm: 'none' },
                        height: 'auto',
                        '& .MuiChip-label': {
                          whiteSpace: 'normal',
                          overflow: 'visible',
                          padding: '4px 8px',
                          lineHeight: 1.2
                        }
                      }}
                    />
                  )}
                </Box>
              }
            />
            
            <FormControlLabel
              control={
                <Switch
                  checked={highContrast}
                  onChange={() => setHighContrast(!highContrast)}
                  name="highContrast"
                  color="primary"
                />
              }
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                  <Typography>{t.highContrast}</Typography>
                  <Tooltip title={t.highContrastHint}>
                    <Chip
                      size="small"
                      label={t.improveReadability}
                      color="secondary"
                      sx={{ 
                        ml: 1,
                        mt: 0.5,
                        maxWidth: { xs: '100%', sm: 'none' },
                        height: 'auto',
                        '& .MuiChip-label': { 
                          whiteSpace: 'normal',
                          overflow: 'visible',
                          padding: '4px 8px',
                          lineHeight: 1.2
                        } 
                      }}
                    />
                  </Tooltip>
                </Box>
              }
            />
            
            <Box sx={{ mt: 2 }}>
              <Typography gutterBottom>
                {t.colorBlindMode}:
              </Typography>
              <FormControl fullWidth size="small" sx={{ mt: 1 }}>
                <Select
                  value={colorBlindMode}
                  onChange={handleChangeColorBlindMode}
                  displayEmpty
                >
                  <MenuItem value="normal">{t.colorBlindTypes.normal}</MenuItem>
                  <MenuItem value="protanopia">{t.colorBlindTypes.protanopia}</MenuItem>
                  <MenuItem value="deuteranopia">{t.colorBlindTypes.deuteranopia}</MenuItem>
                  <MenuItem value="tritanopia">{t.colorBlindTypes.tritanopia}</MenuItem>
                  <MenuItem value="achromatopsia">{t.colorBlindTypes.achromatopsia}</MenuItem>
                </Select>
              </FormControl>
            </Box>
            
            <Box sx={{ mt: 2 }}>
              <Typography gutterBottom>
                {t.language}:
              </Typography>
              <FormControl fullWidth size="small" sx={{ mt: 1 }}>
                <Select
                  value={language}
                  onChange={handleChangeLanguage}
                  displayEmpty
                >
                  <MenuItem value="zh-TW">{translations['zh-TW'].traditionalChinese}</MenuItem>
                  <MenuItem value="zh-CN">{translations['zh-CN'].simplifiedChinese}</MenuItem>
                  <MenuItem value="en">{translations['en'].english}</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Paper>
          
          <Paper sx={{ p: 2 }} elevation={3}>
            <Typography variant="h6" component="h2" gutterBottom sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <RecordVoiceOver sx={{ mr: 1 }} />
                {t.voiceAssistant}
              </Box>
              <Tooltip title={t.voiceCommandsHelp}>
                <IconButton size="small" onClick={() => setOpenVoiceHelp(true)}>
                  <Help fontSize="small" />
                </IconButton>
              </Tooltip>
            </Typography>
            
            <FormControlLabel
              control={
                <Switch
                  checked={voiceCommandEnabled}
                  onChange={toggleVoiceCommand}
                  name="voiceCommand"
                  color="primary"
                />
              }
              label={t.enableVoiceCommand}
            />
            
            {/* 改善语音聆听标签样式 */}
            {voiceCommandEnabled && isListening && (
              <Chip
                size="small"
                label={t.listeningForCommands}
                color="success"  
                icon={<Mic />}  
                sx={{ mt: 1, mb: 1, bgcolor: 'success.main', color: 'white' }}
              />
            )}
            
            <Typography variant="body2" color="textSecondary" sx={{ mt: 1, mb: 2 }}>
              {t.voiceCommandTips}
            </Typography>
            
            <Divider sx={{ my: 2 }} />
            
            <FormControlLabel
              control={
                <Switch
                  checked={textToSpeechEnabled}
                  onChange={() => setTextToSpeechEnabled(!textToSpeechEnabled)}
                  name="textToSpeech"
                  color="primary"
                />
              }
              label={t.enableTextToSpeech}
            />
            
            {textToSpeechEnabled && (
              <>
                <FormControlLabel
                  control={
                    <Switch
                      checked={autoReadCaption}
                      onChange={() => setAutoReadCaption(!autoReadCaption)}
                      name="autoReadCaption"
                      color="primary"
                    />
                  }
                  label={t.autoReadCaptions}
                />
                
                {selectedImages.length > 0 && captions[activeImageIndex] && (
                  <Button
                    variant="outlined"
                    color="primary"
                    startIcon={isReading ? <MicOff /> : <VolumeUp />}
                    onClick={handleReadCaption}
                    fullWidth
                    sx={{ mt: 2 }}
                  >
                    {isReading ? t.stopListening : t.readCaption}
                  </Button>
                )}
              </>
            )}

          </Paper>
        </Grid>

        {/* 主內容區 */}
        <Grid item xs={12} md={9}>
          <Paper sx={{ p: 3, mb: 3 }} elevation={3}>
            <Typography variant="h5" component="h2" gutterBottom>
              <PhotoCamera sx={{ mr: 1, verticalAlign: 'middle' }} />
              {t.imageUploadAndCaption}
            </Typography>

            {selectedImages.length > 0 ? (
              <Box sx={{ mt: 3, mb: 3 }}>
                <Card>
                  <CardMedia
                    component="img"
                    image={selectedImages[activeImageIndex]}
                    alt={t.uploadImage}
                    sx={{ 
                      maxHeight: '400px', 
                      objectFit: 'contain', 
                      bgcolor: darkMode ? '#333' : '#f0f0f0' 
                    }}
                  />
                  
                  {/* 添加图片导航器 */}
                  {selectedImages.length > 1 && (
                    <MobileStepper
                      steps={selectedImages.length}
                      position="static"
                      activeStep={activeImageIndex}
                      sx={{ flexGrow: 1 }}
                      nextButton={
                        <Button 
                          size="small" 
                          onClick={handleNextImage}
                          disabled={selectedImages.length <= 1}
                        >
                          {t.nextImage}
                          <KeyboardArrowRight />
                        </Button>
                      }
                      backButton={
                        <Button 
                          size="small" 
                          onClick={handlePreviousImage}
                          disabled={selectedImages.length <= 1}
                        >
                          <KeyboardArrowLeft />
                          {t.previousImage}
                        </Button>
                      }
                    />
                  )}
                  
                  <CardContent>
                    <Typography variant="h6" component="h3" gutterBottom sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Description sx={{ mr: 1, verticalAlign: 'middle' }} />
                        {t.generatedCaption}
                      </Box>
                      {textToSpeechEnabled && captions[activeImageIndex] && (
                        <Tooltip title={t.readCaption}>
                          <IconButton onClick={handleReadCaption} size="small">
                            <VolumeUp />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Typography>
                    {captions[activeImageIndex] ? (
                      <>
                        <TextField
                          label={t.generatedCaption}
                          multiline
                          rows={4}
                          value={captions[activeImageIndex]}
                          onChange={(e) => {
                            const newCaptions = [...captions];
                            newCaptions[activeImageIndex] = e.target.value;
                            setCaptions(newCaptions);
                          }}
                          fullWidth
                          variant="outlined"
                          sx={{ mb: 2 }}
                        />
                        <Typography variant="body2" color="textSecondary">
                          {t.editHint}
                        </Typography>
                      </>
                    ) : (
                      <Box sx={{ textAlign: 'center', py: 2 }}>
                        <CircularProgress size={24} sx={{ mr: 1, verticalAlign: 'middle' }} />
                        <Typography variant="body1">{t.processing}</Typography>
                      </Box>
                    )}
                  </CardContent>
                  <CardActions>
                    <Button
                      variant="contained"
                      color="primary"
                      startIcon={<Save />}
                      onClick={handleSaveCaption}
                      disabled={!captions[activeImageIndex]}
                    >
                      {t.saveCaption}
                    </Button>
                    {selectedImages.length > 1 && (
                      <Button
                        variant="contained"
                        color="secondary"
                        startIcon={<SaveAlt />}
                        onClick={handleSaveAllCaptions}
                        disabled={!isAllImagesProcessed}
                      >
                        {t.saveAllCaptions}
                      </Button>
                    )}
                    <Button
                      variant="outlined"
                      color="primary"
                      startIcon={<FolderOpen />}
                      onClick={handleOpenFile}
                    >
                      {t.selectOtherImage}
                    </Button>
                  </CardActions>
                </Card>
              </Box>
            ) : (
              <Box
                sx={{
                  border: '2px dashed',
                  borderColor: 'primary.main',
                  borderRadius: 2,
                  p: 5,
                  textAlign: 'center',
                  bgcolor: darkMode ? 'rgba(25, 118, 210, 0.1)' : 'rgba(25, 118, 210, 0.05)',
                }}
              >
                <Typography variant="h6" component="h3" gutterBottom>
                  {t.pleaseUpload}
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {t.dragAndDropHint}
                </Typography>
                <label htmlFor="global-image-upload">
                  <Button
                    variant="contained"
                    color="primary"
                    component="span"
                    startIcon={<CloudUpload />}
                    size="large"
                    sx={{ mt: 2 }}
                  
                    onKeyDown={(e) => {
                      // 当按下空格键或回车键时触发文件选择
                      if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        handleOpenFile();
                      }
                    }}
                    tabIndex={0} // 确保可以通过Tab键获取焦点
                  >
                    {t.selectImage}
                  </Button>
                </label>
                <Typography variant="body2" sx={{ mt: 2 }}>
                  {t.supportedFormats}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {t.shortcutHint}
                </Typography>
              </Box>
            )}
          </Paper>

          {/* 歷史記錄區域 */}
          <Paper sx={{ p: 3 }} elevation={3} id="history">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h5" component="h2">
                <History sx={{ mr: 1, verticalAlign: 'middle' }} />
                {t.history}
              </Typography>
              
              {history.length > 0 && (
                <Button
                  variant="outlined"
                  color="primary"
                  startIcon={<GetApp />}
                  onClick={handleExportAllCaptions}
                  size="small"
                >
                  {t.exportAllCaptions}
                </Button>
              )}
            </Box>
            
            {history.length > 0 ? (
              <Grid container spacing={2}>
                {history.map((item) => (
                  <Grid item xs={12} sm={6} key={item.id}>
                    <Card>
                      <CardMedia
                        component="img"
                        height="140"
                        image={item.imageUrl}
                        alt={t.history}
                        sx={{ objectFit: 'cover' }}
                      />
                      <CardContent>
                        <Typography variant="body2" color="textSecondary" gutterBottom>
                          {item.timestamp}
                        </Typography>
                        
                        {editingHistory === item.id ? (
                          <Box sx={{ position: 'relative' }}>
                            <TextField
                              multiline
                              rows={4}
                              fullWidth
                              value={editedCaption}
                              onChange={(e) => setEditedCaption(e.target.value)}
                              variant="outlined"
                              autoFocus
                              inputRef={editTextFieldRef}
                              aria-label={t.editingCaption}
                              sx={{ mb: 1 }}
                            />
                            {/* 显示语音输入临时文本 */}
                            {tempVoiceInput && (
                              <Paper 
                                elevation={3}
                                sx={{ 
                                  p: 1, 
                                  mt: 1, 
                                  mb: 1, 
                                  bgcolor: 'info.light', 
                                  color: 'info.contrastText',
                                  maxHeight: '100px',
                                  overflow: 'auto',
                                  fontSize: '0.9rem'
                                }}
                              >
                                {tempVoiceInput}
                              </Paper>
                            )}
                            
                            {/* 编辑工具栏 */}
                            <Box sx={{ mt: 1, mb: 2 }}>
                              <Typography variant="subtitle2" gutterBottom>
                                {t.editTools}:
                              </Typography>
                              <ButtonGroup size="small" variant="outlined" sx={{ mb: 1, flexWrap: 'wrap' }}>
                                <Button 
                                  startIcon={<Backspace />}
                                  onClick={() => executeEditCommand('deleteText')}
                                  aria-label={t.deleteText}
                                >
                                  {t.deleteText}
                                </Button>
                                <Button 
                                  startIcon={<Delete />}
                                  onClick={() => executeEditCommand('clearText')}
                                  aria-label={t.clearText}
                                >
                                  {t.clearText}
                                </Button>
                              </ButtonGroup>
                              
                              {/* 语音输入控制 */}
                              <Box sx={{ mt: 1, display: 'flex', alignItems: 'center' }}>
                                {captionVoiceInputActive ? (
                                  <Button
                                    variant="contained"
                                    color="error"
                                    startIcon={<MicOff />}
                                    onClick={stopCaptionVoiceInput}
                                    size="small"
                                    sx={{ mr: 2 }}
                                  >
                                    {t.stopVoiceInput}
                                  </Button>
                                ) : (
                                  <Button
                                    variant="contained"
                                    color="primary"
                                    startIcon={<KeyboardVoice />}
                                    onClick={startCaptionVoiceInput}
                                    size="small"
                                    sx={{ mr: 2 }}
                                  >
                                    {t.startVoiceInput}
                                  </Button>
                                )}
                                
                                {captionVoiceInputActive && (
                                  <Chip 
                                    icon={<Mic />} 
                                    label={t.speakToEdit} 
                                    color="success" 
                                    size="small"
                                  />
                                )}
                              </Box>
                              
                              {/* 语音编辑提示 */}
                              <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                                {t.voiceEditHint}
                              </Typography>
                            </Box>
                          </Box>
                        ) : (
                          <Typography variant="body1">
                            {item.caption}
                          </Typography>
                        )}
                      </CardContent>
                      <CardActions>
                        {editingHistory === item.id ? (
                          <>
                            <Button
                              color="primary"
                              onClick={handleSaveEditHistory}
                              startIcon={<Save />}
                              size="small"
                            >
                              {t.save}
                            </Button>
                            <Button
                              color="secondary"
                              onClick={handleCancelEditHistory}
                              size="small"
                            >
                              {t.cancel}
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button
                              color="primary"
                              onClick={() => handleStartEditHistory(item)}
                              startIcon={<Edit />}
                              size="small"
                            >
                              {t.edit}
                            </Button>
                            
                            <Button
                              color="primary"
                              onClick={(event) => {
                                const anchorEl = event.currentTarget;
                                setDownloadAnchorEl(anchorEl);
                                setSelectedItemForDownload(item);
                              }}
                              startIcon={<GetApp />}
                              size="small"
                            >
                              {t.downloadAs}
                            </Button>
                            
                            {textToSpeechEnabled && (
                              <Button
                                startIcon={<VolumeUp />}
                                onClick={() => {
                                  if ('speechSynthesis' in window) {
                                    const utterance = new SpeechSynthesisUtterance(item.caption);
                                    utterance.rate = speechRate;
                                    utterance.pitch = speechPitch;
                                    
                                    if (selectedVoice) {
                                      const voice = availableVoices.find(v => v.name === selectedVoice);
                                      if (voice) utterance.voice = voice;
                                    }
                                    
                                    speechSynthesisRef.current.speak(utterance);
                                  }
                                }}
                                size="small"
                              >
                                {t.readCaption}
                              </Button>
                            )}
                            
                            <IconButton
                              color="error"
                              size="small"
                              onClick={() => handleDeleteHistory(item)}
                              sx={{ ml: 'auto' }}
                            >
                              <Delete />
                            </IconButton>
                          </>
                        )}
                      </CardActions>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box sx={{ textAlign: 'center', py: 3 }}>
                <Typography variant="body1" gutterBottom>
                  {t.noHistory}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {t.historyHint}
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
    
    {/* 下載格式選擇菜單 */}
    <Menu
      anchorEl={downloadAnchorEl}
      open={Boolean(downloadAnchorEl)}
      onClose={() => setDownloadAnchorEl(null)}
    >
      <MenuItem onClick={() => {
        if (selectedItemForDownload) {
          downloadAsHTML(selectedItemForDownload);
        }
        setDownloadAnchorEl(null);
      }}>
        <ListItemIcon>
          <Code fontSize="small" />
        </ListItemIcon>
        <ListItemText primary={t.downloadHTML} />
      </MenuItem>
      <MenuItem onClick={() => {
        if (selectedItemForDownload) {
          downloadAsPDF(selectedItemForDownload);
        }
        setDownloadAnchorEl(null);
      }}>
        <ListItemIcon>
          <PictureAsPdf fontSize="small" />
        </ListItemIcon>
        <ListItemText primary={t.downloadPDF} />
      </MenuItem>
    </Menu>

    {/* 導出所有標註格式選擇菜單 */}
    <Menu
      anchorEl={exportFormatAnchorEl}
      open={Boolean(exportFormatAnchorEl)}
      onClose={() => setExportFormatAnchorEl(null)}
    >
      <MenuItem onClick={() => {
        exportAllCaptionsAsHTML();
        setExportFormatAnchorEl(null);
      }}>
        <ListItemIcon>
          <Code fontSize="small" />
        </ListItemIcon>
        <ListItemText primary={t.downloadHTML} />
      </MenuItem>
      <MenuItem onClick={() => {
        exportAllCaptionsAsPDF();
        setExportFormatAnchorEl(null);
      }}>
        <ListItemIcon>
          <PictureAsPdf fontSize="small" />
        </ListItemIcon>
        <ListItemText primary={t.downloadPDF} />
      </MenuItem>
      <MenuItem onClick={() => {
        exportAllCaptions();
        setExportFormatAnchorEl(null);
      }}>
        <ListItemIcon>
          <Description fontSize="small" />
        </ListItemIcon>
        <ListItemText primary={t.downloadText || '下載文字檔'} />
      </MenuItem>
    </Menu>
    
    {/* 固定位置的語音控制按鈕 */}
    {window.SpeechRecognition || window.webkitSpeechRecognition ? (
      <Fab 
        color={isListening ? "secondary" : "primary"} 
        sx={{ position: 'fixed', bottom: 16, right: 16 }}
        onClick={toggleVoiceCommand}
        aria-label={isListening ? t.stopListening : t.startListening}
      >
        {isListening ? <MicOff /> : <Mic />}
      </Fab>
    ) : null}

    {/* 設置對話框 */}
    <Dialog 
      open={openSettings} 
      onClose={() => setOpenSettings(false)}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle>
        <Settings sx={{ mr: 1, verticalAlign: 'middle' }} />
        {t.settings}
      </DialogTitle>
      <DialogContent>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
        {language === 'en' ? (
          // 英文版特殊布局
          <Tabs 
            value={settingsTab} 
            onChange={handleSettingsTabChange} 
            aria-label="settings tabs"
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab label="Display" id="tab-0" aria-controls="tabpanel-0" />
            <Tab label="Color Blind" id="tab-1" aria-controls="tabpanel-1" />
            <Tab label="Language" id="tab-2" aria-controls="tabpanel-2" />
            <Tab label="Voice" id="tab-3" aria-controls="tabpanel-3" />
            <Tab label="Keyboard" id="tab-4" aria-controls="tabpanel-4" />
          </Tabs>
        ) : (
          // 其他语言使用默认布局
          <Tabs 
            value={settingsTab} 
            onChange={handleSettingsTabChange} 
            aria-label="settings tabs"
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab label={t.displaySettings} id="tab-0" aria-controls="tabpanel-0" />
            <Tab label={t.colorBlindSettings} id="tab-1" aria-controls="tabpanel-1" />
            <Tab label={t.languageSettings} id="tab-2" aria-controls="tabpanel-2" />
            <Tab label={t.voiceCommandSettings} id="tab-3" aria-controls="tabpanel-3" />
            <Tab label={t.keyboardShortcuts} id="tab-4" aria-controls="tabpanel-4" />
          </Tabs>
        )}
        </Box>
        
        {/* 顯示設置 */}
        <Box role="tabpanel" hidden={settingsTab !== 0} id="tabpanel-0" aria-labelledby="tab-0">
          {settingsTab === 0 && (
            <>
              <Typography variant="h6" component="h3" gutterBottom>
                <FormatSize sx={{ mr: 1, verticalAlign: 'middle' }} />
                {t.fontSettings}
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Typography id="settings-font-size-slider" gutterBottom>
                  {t.fontSize}: {fontSize}px
                </Typography>
                <Slider
                  aria-labelledby="settings-font-size-slider"
                  value={fontSize}
                  onChange={(e, newValue) => setFontSize(newValue)}
                  min={12}
                  max={32}
                  step={2}
                  marks
                  valueLabelDisplay="auto"
                />
                <Typography variant="body2" color="textSecondary">
                  {t.fontSizeRecommendation}
                </Typography>
              </Box>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="h6" component="h3" gutterBottom>
                <ColorLens sx={{ mr: 1, verticalAlign: 'middle' }} />
                {t.displaySettings}
              </Typography>
              
              <FormControlLabel
                control={
                  <Switch
                    checked={darkMode}
                    onChange={() => setDarkMode(!darkMode)}
                    name="darkMode"
                    color="primary"
                  />
                }
                label={t.darkMode}
              />
              
              <Typography variant="body2" color="textSecondary" sx={{ ml: 4, mb: 2 }}>
                {t.darkModeHint}
              </Typography>
              
              <FormControlLabel
                control={
                  <Switch
                    checked={highContrast}
                    onChange={() => setHighContrast(!highContrast)}
                    name="highContrast"
                    color="primary"
                  />
                }
                label={t.highContrast}
              />
              
              <Typography variant="body2" color="textSecondary" sx={{ ml: 4, mb: 2 }}>
                {t.highContrastHint}
              </Typography>
            </>
          )}
        </Box>
        
        {/* 色盲設置 */}
        <Box role="tabpanel" hidden={settingsTab !== 1} id="tabpanel-1" aria-labelledby="tab-1">
          {settingsTab === 1 && (
            <>
              <Typography variant="h6" component="h3" gutterBottom>
                <Visibility sx={{ mr: 1, verticalAlign: 'middle' }} />
                {t.colorBlindSettings}
              </Typography>
              
              <Typography variant="body1" paragraph>
                {t.colorBlindModeHint}
              </Typography>
              
              <FormControl component="fieldset" sx={{ mt: 2 }}>
                <RadioGroup
                  aria-label="color-blind-mode"
                  name="color-blind-mode"
                  value={colorBlindMode}
                  onChange={handleChangeColorBlindMode}
                >
                  <FormControlLabel value="normal" control={<Radio />} label={t.colorBlindTypes.normal} />
                  <FormControlLabel value="protanopia" control={<Radio />} label={t.colorBlindTypes.protanopia} />
                  <FormControlLabel value="deuteranopia" control={<Radio />} label={t.colorBlindTypes.deuteranopia} />
                  <FormControlLabel value="tritanopia" control={<Radio />} label={t.colorBlindTypes.tritanopia} />
                  <FormControlLabel value="achromatopsia" control={<Radio />} label={t.colorBlindTypes.achromatopsia} />
                </RadioGroup>
              </FormControl>
              
              <Divider sx={{ my: 3 }} />
              
              <Typography variant="h6" component="h3" gutterBottom>
                <Palette sx={{ mr: 1, verticalAlign: 'middle' }} />
                色彩預覽
              </Typography>
              
              <Grid container spacing={1} sx={{ mt: 2 }}>
                <Grid item xs={12} sm={4}>
                  <Paper 
                    sx={{ 
                      p: 2, 
                      bgcolor: colorBlindPalettes[colorBlindMode].primary,
                      color: '#fff',
                      textAlign: 'center'
                    }}
                  >
                    Primary
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Paper 
                    sx={{ 
                      p: 2, 
                      bgcolor: colorBlindPalettes[colorBlindMode].secondary,
                      color: '#fff',
                      textAlign: 'center'
                    }}
                  >
                    Secondary
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Paper 
                    sx={{ 
                      p: 2, 
                      bgcolor: colorBlindPalettes[colorBlindMode].success,
                      color: '#fff',
                      textAlign: 'center'
                    }}
                  >
                    Success
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Paper 
                    sx={{ 
                      p: 2, 
                      bgcolor: colorBlindPalettes[colorBlindMode].error,
                      color: '#fff',
                      textAlign: 'center'
                    }}
                  >
                    Error
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Paper 
                    sx={{ 
                      p: 2, 
                      bgcolor: colorBlindPalettes[colorBlindMode].warning,
                      color: '#000',
                      textAlign: 'center'
                    }}
                  >
                    Warning
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Paper 
                    sx={{ 
                      p: 2, 
                      bgcolor: colorBlindPalettes[colorBlindMode].info,
                      color: '#fff',
                      textAlign: 'center'
                    }}
                    >
                    Info
                  </Paper>
                </Grid>
              </Grid>
            </>
          )}
        </Box>
        
        {/* 語言設置 */}
        <Box role="tabpanel" hidden={settingsTab !== 2} id="tabpanel-2" aria-labelledby="tab-2">
          {settingsTab === 2 && (
            <>
              <Typography variant="h6" component="h3" gutterBottom>
                <Translate sx={{ mr: 1, verticalAlign: 'middle' }} />
                {t.languageSettings}
              </Typography>
              
              <FormControl component="fieldset" sx={{ mt: 2 }}>
                <RadioGroup
                  aria-label="language-selection"
                  name="language-selection"
                  value={language}
                  onChange={handleChangeLanguage}
                >
                  <FormControlLabel value="zh-TW" control={<Radio />} label={translations['zh-TW'].traditionalChinese} />
                  <FormControlLabel value="zh-CN" control={<Radio />} label={translations['zh-CN'].simplifiedChinese} />
                  <FormControlLabel value="en" control={<Radio />} label={translations['en'].english} />
                </RadioGroup>
              </FormControl>
            </>
          )}
        </Box>
        
        {/* 語音指令設置 */}
        <Box role="tabpanel" hidden={settingsTab !== 3} id="tabpanel-3" aria-labelledby="tab-3">
          {settingsTab === 3 && (
            <>
              <Typography variant="h6" component="h3" gutterBottom>
                <Mic sx={{ mr: 1, verticalAlign: 'middle' }} />
                {t.voiceCommandSettings}
              </Typography>
              
              {(window.SpeechRecognition || window.webkitSpeechRecognition) ? (
                <>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={voiceCommandEnabled}
                        onChange={toggleVoiceCommand}
                        name="voiceCommand"
                        color="primary"
                      />
                    }
                    label={voiceCommandEnabled ? t.voiceCommandActive : t.voiceCommandInactive}
                  />
                  <Typography variant="body2" color="textSecondary" sx={{ ml: 4, mb: 2 }}>
                    {t.voiceCommandExample}
                  </Typography>
                
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={() => setOpenVoiceHelp(true)}
                    startIcon={<Help />}
                    sx={{ mb: 3 }}
                  >
                    {t.voiceCommandsHelp}
                  </Button>
                </>
              ) : (
                <Alert severity="warning" sx={{ mb: 3 }}>
                  {t.voiceCommandNotSupported}
                </Alert>
              )}
            
              <Divider sx={{ my: 2 }} />
            
              <Typography variant="h6" component="h3" gutterBottom>
                <VolumeUp sx={{ mr: 1, verticalAlign: 'middle' }} />
                {t.textToSpeechSettings}
              </Typography>
            
              {'speechSynthesis' in window ? (
                <>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={textToSpeechEnabled}
                        onChange={() => setTextToSpeechEnabled(!textToSpeechEnabled)}
                        name="textToSpeech"
                        color="primary"
                      />
                    }
                    label={textToSpeechEnabled ? t.textToSpeechActive : t.textToSpeechInactive}
                  />
                
                  {textToSpeechEnabled && (
                    <>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={autoReadCaption}
                            onChange={() => setAutoReadCaption(!autoReadCaption)}
                            name="autoReadCaption"
                            color="primary"
                          />
                        }
                        label={t.autoReadCaptions}
                      />
                    
                      <Box sx={{ mt: 2 }}>
                        <Typography id="speech-rate-slider" gutterBottom>
                          {t.speechRate}: {speechRate}x
                        </Typography>
                        <Slider
                          aria-labelledby="speech-rate-slider"
                          value={speechRate}
                          onChange={(e, newValue) => setSpeechRate(newValue)}
                          min={0.5}
                          max={2}
                          step={0.1}
                          marks
                          valueLabelDisplay="auto"
                        />
                      </Box>
                    
                      <Box sx={{ mt: 2 }}>
                        <Typography id="speech-pitch-slider" gutterBottom>
                          {t.speechPitch}: {speechPitch}
                        </Typography>
                        <Slider
                          aria-labelledby="speech-pitch-slider"
                          value={speechPitch}
                          onChange={(e, newValue) => setSpeechPitch(newValue)}
                          min={0.5}
                          max={2}
                          step={0.1}
                          marks
                          valueLabelDisplay="auto"
                        />
                      </Box>
                    
                      {availableVoices.length > 0 && (
                        <Box sx={{ mt: 2 }}>
                          <Typography gutterBottom>
                            {t.speechVoice}:
                          </Typography>
                          <FormControl fullWidth size="small">
                            <Select
                              value={selectedVoice}
                              onChange={(e) => setSelectedVoice(e.target.value)}
                              displayEmpty
                            >
                              {availableVoices.map((voice) => (
                                <MenuItem key={voice.name} value={voice.name}>
                                  {`${voice.name} (${voice.lang})`}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </Box>
                      )}
                    
                      <Button
                        variant="outlined"
                        color="primary"
                        startIcon={<VolumeUp />}
                        onClick={handleTestVoice}
                        sx={{ mt: 2 }}
                      >
                        {t.testVoice}
                      </Button>
                    </>
                  )}
                </>
              ) : (
                <Alert severity="warning">
                  Your browser does not support speech synthesis
                </Alert>
              )}
            </>
          )}
        </Box>
        
        {/* 鍵盤快捷鍵 */}
        <Box role="tabpanel" hidden={settingsTab !== 4} id="tabpanel-4" aria-labelledby="tab-4">
          {settingsTab === 4 && (
            <>
              <Typography variant="h6" component="h3" gutterBottom>
                <Keyboard sx={{ mr: 1, verticalAlign: 'middle' }} />
                {t.keyboardShortcuts}
              </Typography>
              
              <List dense>
                <ListItem>
                  <ListItemText 
                    primary="Ctrl + O" 
                    secondary={t.shortcuts.openFile} 
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="Ctrl + S" 
                    secondary={t.shortcuts.saveCaption} 
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="Ctrl + Shift + S" 
                    secondary={t.shortcuts.saveAllCaptions} 
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="Ctrl + +" 
                    secondary={t.shortcuts.increaseFontSize} 
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="Ctrl + -" 
                    secondary={t.shortcuts.decreaseFontSize} 
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="Ctrl + ," 
                    secondary={t.shortcuts.openSettings} 
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="Ctrl + ?" 
                    secondary={t.shortcuts.openHelp} 
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="Ctrl + V" 
                    secondary={t.shortcuts.toggleVoiceCommand} 
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="Ctrl + R" 
                    secondary={t.shortcuts.readCaption} 
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary={language === 'en' ? "Right Arrow" : "右箭頭"} 
                    secondary={t.shortcuts.nextImage} 
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary={language === 'en' ? "Left Arrow" : "左箭頭"} 
                    secondary={t.shortcuts.previousImage} 
                  />
                </ListItem>
              </List>
            </>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpenSettings(false)} color="primary">
          {t.close}
        </Button>
      </DialogActions>
    </Dialog>

    {/* 幫助對話框 - 已增強键盘快捷键部分并把它移到最前面 */}
    <Dialog open={openHelp} onClose={() => setOpenHelp(false)} fullWidth maxWidth="md">
      <DialogTitle>
        <Help sx={{ mr: 1, verticalAlign: 'middle' }} />
        {t.helpGuide}
      </DialogTitle>
      <DialogContent>
        {/* 键盘快捷键部分移到最前面 */}
        <Typography variant="h6" component="h3" gutterBottom>
          {t.systemDescription}
        </Typography>
        
        <Typography variant="body1" paragraph>
          {t.systemPurpose}
        </Typography>

        <Typography variant="subtitle1" gutterBottom>
          {t.basicSteps}
        </Typography>
        
        <List>
          <ListItem>
            <ListItemText 
              primary={`1. ${t.step1}`} 
              secondary={t.step1Detail} 
            />
          </ListItem>
          <ListItem>
            <ListItemText 
              primary={`2. ${t.step2}`} 
              secondary={t.step2Detail} 
            />
          </ListItem>
          <ListItem>
            <ListItemText 
              primary={`3. ${t.step3}`} 
              secondary={t.step3Detail} 
            />
          </ListItem>
        </List>
        
        <Typography variant="subtitle1" gutterBottom>
          {t.accessibilityFeatures}
        </Typography>
        
        <List>
          <ListItem>
            <ListItemText 
              primary={t.fontSizeAdjustment} 
              secondary={t.fontSizeAdjustmentDetail} 
            />
          </ListItem>
          <ListItem>
            <ListItemText 
              primary={t.darkModeFeature} 
              secondary={t.darkModeFeatureDetail} 
            />
          </ListItem>
          <ListItem>
            <ListItemText 
              primary={t.highContrastFeature} 
              secondary={t.highContrastFeatureDetail} 
            />
          </ListItem>
          <ListItem>
            <ListItemText 
              primary={t.colorBlindFeature} 
              secondary={t.colorBlindFeatureDetail} 
            />
          </ListItem>
          <ListItem>
            <ListItemText 
              primary={t.keyboardNavigation} 
              secondary={t.keyboardNavigationDetail} 
            />
          </ListItem>
          <ListItem>
            <ListItemText 
              primary={t.voiceCommandFeature} 
              secondary={t.voiceCommandFeatureDetail} 
            />
          </ListItem>
        </List>
        
        <Typography variant="subtitle1" gutterBottom>
          {t.needMoreHelp}
        </Typography>
        
        <Typography variant="body1">
          {t.contactSupport}
          <Link href="mailto:support@example.com" sx={{ ml: 1 }}>
            support@example.com
          </Link>
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpenHelp(false)} color="primary">
          {t.close}
        </Button>
      </DialogActions>
    </Dialog>
    
    {/* 語音指令幫助對話框 */}
    <Dialog open={openVoiceHelp} onClose={() => setOpenVoiceHelp(false)}>
      <DialogTitle>
        <RecordVoiceOver sx={{ mr: 1, verticalAlign: 'middle' }} />
        {t.voiceCommandsHelp}
      </DialogTitle>
      <DialogContent>
        <Typography variant="body1" paragraph>
          {t.voiceCommandsHelpDetail}
        </Typography>
        
        <List>
          <ListItem>
            <ListItemIcon>
              <CloudUpload color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.voiceCommands.uploadImage} 
              secondary={t.shortcuts.openFile}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <Save color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.voiceCommands.saveCaption} 
              secondary={t.shortcuts.saveCaption}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <SaveAlt color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.voiceCommands.saveAllCaptions} 
              secondary={t.shortcuts.saveAllCaptions}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <ZoomIn color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.voiceCommands.increaseFontSize} 
              secondary={t.shortcuts.increaseFontSize}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <ZoomOut color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.voiceCommands.decreaseFontSize} 
              secondary={t.shortcuts.decreaseFontSize}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <KeyboardArrowRight color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.voiceCommands.nextImage} 
              secondary={t.nextImage}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <KeyboardArrowLeft color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.voiceCommands.previousImage} 
              secondary={t.previousImage}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <ColorLens color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.voiceCommands.toggleDarkMode} 
              secondary={t.darkMode}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <Contrast color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.voiceCommands.toggleHighContrast} 
              secondary={t.highContrast}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <Settings color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.voiceCommands.openSettings} 
              secondary={t.settings}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <Help color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.voiceCommands.openHelp} 
              secondary={t.helpGuide}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <History color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.voiceCommands.goToHistory} 
              secondary={t.history}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <VolumeUp color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.readCaption} 
              secondary={t.enableTextToSpeech}
            />
          </ListItem>
        </List>
        
        <Divider sx={{ my: 2 }} />
        
        <Typography variant="h6" component="h3" gutterBottom>
          {t.voiceInputTips}
        </Typography>
        
        <List>
          <ListItem>
            <ListItemIcon>
              <Edit color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.editingCaption} 
              secondary={t.voiceEditHint}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <KeyboardVoice color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.startVoiceInput} 
              secondary={t.speakToEdit}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <ContentCut color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.deleteText} 
              secondary={t.decreaseText}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <AddCircle color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.addText} 
              secondary={t.increaseText}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <Check color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.saveEdit} 
              secondary={t.save}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <Close color="primary" />
            </ListItemIcon>
            <ListItemText 
              primary={t.cancelEdit} 
              secondary={t.cancel}
            />
          </ListItem>
        </List>
        
        <Typography variant="subtitle1" gutterBottom>
          {t.voiceCommandTips}
        </Typography>
        
        <Typography variant="body2" color="textSecondary" paragraph>
          {t.voiceCommandExample}
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpenVoiceHelp(false)} color="primary">
          {t.close}
        </Button>
      </DialogActions>
    </Dialog>

    {/* 刪除確認對話框 */}
    <Dialog
      open={deleteConfirmOpen}
      onClose={handleCancelDelete}
    >
      <DialogTitle>{t.delete}</DialogTitle>
      <DialogContent>
        <Typography>{t.deleteConfirm}</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCancelDelete} color="primary">
          {t.no}
        </Button>
        <Button onClick={handleConfirmDelete} color="error">
          {t.yes}
        </Button>
      </DialogActions>
    </Dialog>

    {/* 提示消息 */}
    <Snackbar
      open={snackbarOpen}
      autoHideDuration={6000}
      onClose={closeSnackbar}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
    >
      <Alert onClose={closeSnackbar} severity={snackbarSeverity} sx={{ width: '100%' }}>
        {snackbarMessage}
      </Alert>
    </Snackbar>
  </ThemeProvider>
);
}

export default App;