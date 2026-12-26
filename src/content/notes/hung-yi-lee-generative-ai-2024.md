---
title: "李宏毅 生成式 AI 導論 2024"
description: "跟著李宏毅老師的課程，從 AI 歷史、生成式 AI 的定義，到 ChatGPT 為什麼也是一個函式。"
topic: ai
status: budding
tags: ["生成式AI","課程筆記"]
featured: true
source: hackmd
draft: true # 有 23 張圖片下載失敗，修好後重新匯入就會自動上線
---
## 第0講

### 論文參考：arXiv

**電腦科學人工智慧**相關的文章會在論文發表前先放在arXiv，通常為最新的研究

網址後面的數字2205則代表：
* 22=2022年
* 05=05月

![李宏毅 生成式 AI 導論 2024 圖 1](https://hackmd.io/_uploads/SJBMVCd_R.png)

### AI歷史

#### GPT2
2019年參數為：15B(億)

## 第1講

人工智慧(Artificial Intelligence, AI)

人工智慧 (目標)
讓機器展現「智慧」

### 生成式工智慧（Generative AI）

![李宏毅 生成式 AI 導論 2024 圖 2](https://hackmd.io/_uploads/rkhYM3htA.png)

### 複雜的定義
盡乎無法窮舉，以中文字組成100字文章的可能性為例

![李宏毅 生成式 AI 導論 2024 圖 3](https://hackmd.io/_uploads/S1gzXn3tA.png)

### 誰不屬於生成式AI?

* 垃圾郵件偵測
* 貓狗分類器

![李宏毅 生成式 AI 導論 2024 圖 4](https://hackmd.io/_uploads/H1XBQ22YR.png)

### 人工智慧(目標)與生成式人工智慧(目標之一)的關係

![李宏毅 生成式 AI 導論 2024 圖 5](https://hackmd.io/_uploads/rJ_2mh2KR.png)

### 機器學習 (Machine Learning)
機器自動從資料找一個函式

![李宏毅 生成式 AI 導論 2024 圖 6](https://hackmd.io/_uploads/ryXEEn3FA.png)

### 假設要做一個機器可以分辨貓和狗

* 訓練, training (學習, learning)
* 測試, testing (推論, inference)

![李宏毅 生成式 AI 導論 2024 圖 7](https://hackmd.io/_uploads/rJAtS23KR.png)

函式通常都以**類神經網路 (Neural Network)**的方式表示

* 類神經網路 (Neural Network)：含有大量參數的函式
* 深度學習 (Deep Learning)是一種機器學習技術

![李宏毅 生成式 AI 導論 2024 圖 8](https://hackmd.io/_uploads/BJnTBh2K0.png)

### 機器學習與生成式人工智慧(目標之一)的關係

* 機器學習是一種手段
* 深度學習式更厲害的手段
* 今日生成式AI多以**深度學習**達成

![李宏毅 生成式 AI 導論 2024 圖 9](https://hackmd.io/_uploads/Bk4FL3hKR.png)

### Chatgpt也是個函式

* Transformer 是類神經網路的一種

![李宏毅 生成式 AI 導論 2024 圖 10](https://hackmd.io/_uploads/ByO1v3nF0.png)

用機器學習把上億個參數找出來

![李宏毅 生成式 AI 導論 2024 圖 11](https://hackmd.io/_uploads/ryzMDnhtR.png)

### AI畫圖也是個函式

輸入文字 => 輸出圖片

![李宏毅 生成式 AI 導論 2024 圖 12](https://hackmd.io/_uploads/BJeDD33KC.png)

### 以獵人故事為例－機器學習

Regression, Classification = 從有限的答案去得到選項的問題 

Generation = 產生有結構的複雜東西 (例如：文句、圖片)
擬人化的講法－創造

![ai_獵人](https://hackmd.io/_uploads/rytzFh2tA.png)

### 機器需要能夠產生在訓練時從來沒有看過的東西
要有「創造力」

![李宏毅 生成式 AI 導論 2024 圖 14](https://hackmd.io/_uploads/HJ7dK33K0.png)

### 如何做到文字接龍?

Chatgpt核心精神－「文字接龍」
先判斷問題回答的第一個字
再判斷第一個字後接哪個字比較合理
該結束的時候輸入[END]結束

![李宏毅 生成式 AI 導論 2024 圖 15](https://hackmd.io/_uploads/SJ0V9hhFR.png)

### 語言模型與AI的關係
![李宏毅 生成式 AI 導論 2024 圖 16](https://hackmd.io/_uploads/Hk0Yq23KA.png)

### 生成策略

文章用文字構成
圖片用**像素**構成

![李宏毅 生成式 AI 導論 2024 圖 17](https://hackmd.io/_uploads/SklQjhhFA.png)

Autoregressive Generation：將複雜的物件拆解成較小的單位，依照某種固定的順序依序生成

### 影像版GPT

openAI在多年前就有打造**影像版GPT**
不過沒有紅起來

![ai1_影像版gpt](https://hackmd.io/_uploads/ry1Yo32F0.png)

### 生成式AI不是今天才有 ...

深層學習：深度學習
結構化：生成式AI

不過技術差異很大，但概念先前就一樣

![李宏毅 生成式 AI 導論 2024 圖 19](https://hackmd.io/_uploads/BJO3in3KR.png)

### 生成式AI例子：Google翻譯

Google 翻譯 ： 2016年上線

但今日生成式AI為什麼突然爆紅?

![李宏毅 生成式 AI 導論 2024 圖 20](https://hackmd.io/_uploads/B1UH323KA.png)

**預習**
講師個人 YouTube 頻道:介紹大型語言模型 (GPT) 的打造過程 

## 80分鐘快速全面了解大型語言模型

### 創建My GPTs

1. 點選Create a GPT
![李宏毅 生成式 AI 導論 2024 圖 21](https://hackmd.io/_uploads/rkOwCnW3C.png)

2.填寫名稱、描述後上傳知識
右邊可以預覽詢問Chat GPT的內容

![李宏毅 生成式 AI 導論 2024 圖 22](https://hackmd.io/_uploads/HkjAChbhR.png)

所以打造AI應用只需要一瞬間

### ChatGPT各字詞解釋

Pre-trained 預訓練 接下來的課程會提到

![李宏毅 生成式 AI 導論 2024 圖 23](https://hackmd.io/_uploads/SJL_KaW3C.png)
