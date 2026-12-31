---
title: "iPas AI 應用規劃師"
description: "AI 應用規劃師證照的課程筆記：從認識 AI、將問題函數化，到各種機器學習演算法與工業 4.0。"
topic: ai
status: evergreen
tags: ["證照","機器學習"]
featured: true
source: hackmd
draft: true
---
## 人工智慧導論

## 課程大綱
![iPas AI 應用規劃師 圖 1](/notes/ipas-ai-application-planner/001-H1hSj63Ryx.png)

1950年代開始AI開始發展

### 1.認識AI

![iPas AI 應用規劃師 圖 2](/notes/ipas-ai-application-planner/002-HJQ2Rp301l.png)

### 2.將問題函數化

函數：輸入一樣東西(input)，會得到一個輸出(output)

![iPas AI 應用規劃師 圖 3](/notes/ipas-ai-application-planner/003-BJYhmAhR1e.png)

聊天機器人大多使用**RNN**

![iPas AI 應用規劃師 圖 4](/notes/ipas-ai-application-planner/004-HkdBYAnAJl.png)

定義域X=>值域Y
1.X中的所有元素都要對應到Y裡面的元素
2.X裡面所有元素都只能對應到Y裡面的某一個元素

![iPas AI 應用規劃師 圖 5](/notes/ipas-ai-application-planner/005-B1RG5AnA1e.png)

#### 利用AI解決問題的步驟

1. 提出問題
2. 把問題化為函數的形式
3. 收集歷史資料：收集考古題，例如用70%的資料當作訓練資料(training data)，剩下30%的資料當作測試資料(testing data)
4. 打造一個函數學習機：用機器學習(machine learning)或神經網路(neural network)等方法構建函數學習機
5. 學習(訓練)：

![iPas AI 應用規劃師 圖 6](/notes/ipas-ai-application-planner/006-ryX7h03Cyg.png)

#### loss function(損失函數)

確認函數學習機所學到的函數和真正訓練資料中的差異多少
**損失函數越小越好**

![iPas AI 應用規劃師 圖 7](/notes/ipas-ai-application-planner/007-HyRd20nC1x.png)

![iPas AI 應用規劃師 圖 8](/notes/ipas-ai-application-planner/008-rJDlaR3Ckl.png)

![iPas AI 應用規劃師 圖 9](/notes/ipas-ai-application-planner/009-BynMTChRye.png)

本單元重點回顧：
![iPas AI 應用規劃師 圖 10](/notes/ipas-ai-application-planner/010-SkTn6R3Ayg.png)

### 3.機器學習演算法導論

分類(Classification)：將未知的新訊息歸納進已知的資訊
分類問題的前提，是要有明確的分類存在。
ex:生物可區分為動物、植物、微生物

![iPas AI 應用規劃師 圖 11](/notes/ipas-ai-application-planner/011-Sk0jS3yylg.png)

標籤(Label)：分類的結果

![iPas AI 應用規劃師 圖 12](/notes/ipas-ai-application-planner/012-SyB-LnJkxe.png)

分群(Clustering)：一群資料沒有明確的分類或群體，而必須透過特徵(Feature)來做區分

![iPas AI 應用規劃師 圖 13](/notes/ipas-ai-application-planner/013-r1H8LnJ1ex.png)

![iPas AI 應用規劃師 圖 14](/notes/ipas-ai-application-planner/014-ryVdLnJkle.png)

監督式學習：將資料樣本加上「標籤」(Label)
非監督式學習：不會加上標籤，採用不同方式將樣本群歸類為若干群

![iPas AI 應用規劃師 圖 15](/notes/ipas-ai-application-planner/015-S1ewn8nJ1gl.png)

監督式學習(分類)

顧客評價這欄，會稱之為標籤(Label)
![iPas AI 應用規劃師 圖 16](/notes/ipas-ai-application-planner/016-HktWPhkyxx.png)

若顧客評價是標籤，則其他欄位可視為特徵(Feature)

![iPas AI 應用規劃師 圖 17](/notes/ipas-ai-application-planner/017-HktBw2Jylx.png)

預測(Prediction)
![iPas AI 應用規劃師 圖 18](/notes/ipas-ai-application-planner/018-rkycwh11xg.png)

非監督式學習案例
沒有顧客評價，依靠其中的特徵來畫出一兩個變數的平面圖
![iPas AI 應用規劃師 圖 19](/notes/ipas-ai-application-planner/019-ryszu3k1gl.png)

![iPas AI 應用規劃師 圖 20](/notes/ipas-ai-application-planner/020-H1zju3kkxg.png)

監督式學習：分類，有標籤 (產品的分類)
非監督式學習：分群，無標籤 (未知的答案，比如未來球賽輸贏)

![iPas AI 應用規劃師 圖 21](/notes/ipas-ai-application-planner/021-SkH1Yn1kex.png)

| 比較項目 | 監督式學習 (Supervised Learning) | 非監督式學習 (Unsupervised Learning) |
| :--- | :--- | :--- |
| **資料特色** | 資料樣本會加上明確的「**標籤 (Label)**」，如顧客評價。除了標籤外的其他欄位資訊稱為「特徵 (Feature)」 。 | 資料**沒有加上標籤**（未知的答案）。必須透過資料本身的「特徵 (Feature)」來進行區分與歸類 。 |
| **主要任務** | **分類 (Classification)**、**預測 (Prediction)** 。 | **分群 (Clustering)** 。 |
| **應用說明** | 分類的前提是必須有明確的類別存在（例如：動物、植物、微生物） 。| 

重點回顧
![iPas AI 應用規劃師 圖 22](/notes/ipas-ai-application-planner/022-B13YY2k1xe.png)

### 4.機器學習演算法導論II

#### SVM

到第一個紅色的點跟第一個藍色的點的寬度可以用向量的方式表達
則稱為SVM

![iPas AI 應用規劃師 圖 23](/notes/ipas-ai-application-planner/023-Hyn04Y4keg.png)

![iPas AI 應用規劃師 圖 24](/notes/ipas-ai-application-planner/024-ByfcHKV1xl.png)

#### 線性vs非線性分類器

如下圖，無法用直線區分的資料樣態，則區要使用非線性分類器

![iPas AI 應用規劃師 圖 25](/notes/ipas-ai-application-planner/025-r1o4LKE1ll.png)

### k-平均演算法

非監督式的學習法，屬於分群的算法，k是用來設定分群的群數，找每個群的重心

KNN則是分類的方法，屬於監督式學習，k用來設定最近的鄰居數量，找最近的鄰居

![iPas AI 應用規劃師 圖 26](/notes/ipas-ai-application-planner/026-ByI7PtVyeg.png)

![iPas AI 應用規劃師 圖 27](/notes/ipas-ai-application-planner/027-S13pPFVygl.png)

![iPas AI 應用規劃師 圖 28](/notes/ipas-ai-application-planner/028-HJfN_FNJeg.png)

![iPas AI 應用規劃師 圖 29](/notes/ipas-ai-application-planner/029-HkzP_K4yxe.png)

當發現編號6距離B群的群重心比較近，則會重新將編號6歸類到第二群

![iPas AI 應用規劃師 圖 30](/notes/ipas-ai-application-planner/030-S1L0OYVkex.png)

![iPas AI 應用規劃師 圖 31](/notes/ipas-ai-application-planner/031-BJp8FFEJgg.png)

#### 重點回顧
SVM
線性分類器：兩個維度可形成一個平面
非線性分類器
K-means v.s KNN

| K-means | KNN | 
| -------- | -------- |
| 非監督式     | 監督式    | 
| 分群 | 分類 |
| 找鄰近的鄰居     | 找分群的重心     | 

![iPas AI 應用規劃師 圖 32](/notes/ipas-ai-application-planner/032-HyiK5YEkeg.png)

### 5.機器學習演算法導論III

決策樹
![iPas AI 應用規劃師 圖 33](/notes/ipas-ai-application-planner/033-BJ1pKGUyeg.png)

二元樹(binary tree)
多元樹(N-ary tree)

![iPas AI 應用規劃師 圖 34](/notes/ipas-ai-application-planner/034-S1hvcMLyex.png)

根結點(root):A
節點(node)

如果節點有超過兩個以上的稱為多元樹，兩個以下的稱為二元樹

![iPas AI 應用規劃師 圖 35](/notes/ipas-ai-application-planner/035-SJdfjz8kle.png)

![iPas AI 應用規劃師 圖 36](/notes/ipas-ai-application-planner/036-H1tRjG81gl.png)

用決策樹的方式透過看烤箱溫度、烤箱濕度作為兩項特徵，顧客評價作為分類標籤

![iPas AI 應用規劃師 圖 37](/notes/ipas-ai-application-planner/037-BJWnyXUyxl.png)

使用決策樹發現，以「烤箱濕度」特徵進行分類，可以發現濕度<=23度時，顧客的評價通常是滿意的；反之，當烤箱濕度>23度，顧客的評價通常是不滿意

![iPas AI 應用規劃師 圖 38](/notes/ipas-ai-application-planner/038-rySMzQIkeg.png)

若以烤箱溫度來分類，會發現沒辦法做出完美的分類

![iPas AI 應用規劃師 圖 39](/notes/ipas-ai-application-planner/039-rJDZQQ8yge.png)

![iPas AI 應用規劃師 圖 40](/notes/ipas-ai-application-planner/040-HJe1OQXI1ex.png)

資訊獲利(information gain)：透過哪種特徵分類得出的整體正確率較高

![iPas AI 應用規劃師 圖 41](/notes/ipas-ai-application-planner/041-HJd-EX8kxx.png)

最終透過烤箱溫度、烤箱濕度整理出來的決策樹

![iPas AI 應用規劃師 圖 42](/notes/ipas-ai-application-planner/042-Hk8U4XI1xx.png)

重點回顧
![iPas AI 應用規劃師 圖 43](/notes/ipas-ai-application-planner/043-HkUkr7L1gg.png)

### 6.機器學習演算法導論IV

#### 案例式推論

![iPas AI 應用規劃師 圖 44](/notes/ipas-ai-application-planner/044-HJqZqlFylg.png)

![iPas AI 應用規劃師 圖 45](/notes/ipas-ai-application-planner/045-SykK9gtkxl.png)

#### KNN

K-Nearest Neighbor , K最近鄰居法 , 監督式機器學習

![iPas AI 應用規劃師 圖 46](/notes/ipas-ai-application-planner/046-Bk0ZoxYkle.png)

![iPas AI 應用規劃師 圖 47](/notes/ipas-ai-application-planner/047-B1uOixKJgg.png)

將k值設定為2，就會找出編號7的2個最近的鄰居

![iPas AI 應用規劃師 圖 48](/notes/ipas-ai-application-planner/048-HJ02oeYyee.png)

發現最近的鄰居是編號2跟編號7

![iPas AI 應用規劃師 圖 49](/notes/ipas-ai-application-planner/049-H1Gc2eK1ex.png)

k=2，剛好兩個鄰近的點一個滿意，另一個不滿意，所以無法推測編號7是否為滿意

投票法：根據找到的鄰居的結果來投票

![iPas AI 應用規劃師 圖 50](/notes/ipas-ai-application-planner/050-BkWJ6gtygl.png)

當設定k=3，可以看到最近的是2、3、6
2個不滿意，1個滿意
所以會把樣本7落在不滿意

![image](https://hackmd.io/_uploads/SyO

通常k=3容易得到解決方法

![iPas AI 應用規劃師 圖 51](/notes/ipas-ai-application-planner/051-ryN6ClYJxl.png)

重點回顧

![iPas AI 應用規劃師 圖 52](/notes/ipas-ai-application-planner/052-HyQz1ZK1lx.png)

### 7.工業4.0導論

#### 工業4.0的定義與概念

![iPas AI 應用規劃師 圖 53](/notes/ipas-ai-application-planner/053-rJLJVz91xl.png)

![iPas AI 應用規劃師 圖 54](/notes/ipas-ai-application-planner/054-Byud4G5ylx.png)

以台灣為例的實施政策
![iPas AI 應用規劃師 圖 55](/notes/ipas-ai-application-planner/055-BJOQHM9Jlx.png)

以網宇實體系統(Cyber-physical system, CPS)作為製造系統的核心，並結合物聯網(Internet of Things, IoT)與網路服務(Internet of Service, IoS)建構智慧工廠(Smart factory)

![iPas AI 應用規劃師 圖 56](/notes/ipas-ai-application-planner/056-rky9vz9yxx.png)

美國政府2011年6月
* 提出「先進製造夥伴關係」(Advanced manufacturing partnership, AMP)計畫
* 建構「國家製造機構網路」(National network of manufacturing institue, NNMI)

![iPas AI 應用規劃師 圖 57](/notes/ipas-ai-application-planner/057-BkmZOfqylg.png)

奇異公司(通用電氣：General electric, GE)
* 提出「工業網際網路」(Industrial internet)
* 與AT&T、思科(Cisco)、IBM、Intel等大型企業，在美國共同成立「工業網際網路聯盟」(Industrial internet consortium, IIC)

![iPas AI 應用規劃師 圖 58](/notes/ipas-ai-application-planner/058-HJ5-KG51le.png)

亞洲地區
* 日本2015年提出人機共存未來工廠
* 韓國2014年提出「製造創新3.0」
* 台灣2015年擬定「行政院生產力4.0發展方案」

![iPas AI 應用規劃師 圖 59](/notes/ipas-ai-application-planner/059-SJakqfckll.png)

工業4.0 第四次工業革命
* 皆已智慧化為目標

![iPas AI 應用規劃師 圖 60](/notes/ipas-ai-application-planner/060-H1ZB5M91lx.png)

物聯網

![iPas AI 應用規劃師 圖 61](/notes/ipas-ai-application-planner/061-S1m09G5ylg.png)

雲端運算(Cloud computing)
* 基礎設施即服務(Infrastructure as a service, IaaS)
* 平台即服務(Platform as a service, PaaS)
* 軟體即服務(Software as a service, SaaS)

通常以租賃的方式計費

![iPas AI 應用規劃師 圖 62](/notes/ipas-ai-application-planner/062-BkjfjM5ygl.png)

巨量資料分析
* 2010全球的資料量已進入ZB時代(1ZB=1兆GB)

![iPas AI 應用規劃師 圖 63](/notes/ipas-ai-application-planner/063-BJmnsMq1ex.png)

* 加工元件(Workpiece)均裝設感測器(sensor)
* 傳統為Structured query language(SQL)處理方式，未來轉為 Not only SQL(No SQL)

![iPas AI 應用規劃師 圖 64](/notes/ipas-ai-application-planner/064-ryHG2z9yxe.png)

![iPas AI 應用規劃師 圖 65](/notes/ipas-ai-application-planner/065-ByEa2G5kee.png)

虛實系統

![iPas AI 應用規劃師 圖 66](/notes/ipas-ai-application-planner/066-rk1e6zckee.png)

重點回顧：

* 以網宇實體系統(Cyber-physical system, CPS)作為製造系統的核心，並結合物聯網(Internet of Things, IoT)與網路服務(Internet of Service, IoS)建構智慧工廠(Smart factory)
* 物聯網、雲端運算、大數據、人工智慧、虛實系統..等

![iPas AI 應用規劃師 圖 67](/notes/ipas-ai-application-planner/067-rJqrTM9Jel.png)
