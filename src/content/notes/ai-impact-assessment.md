---
title: "AI 衝擊評估（碩士論文筆記）"
description: "碩士論文研究過程的紀錄：ALTAI 可信任 AI 評估清單、ISO 42005 名詞定義、公平性、重新識別風險與 SHAP 可解釋性。"
topic: ai-governance
status: budding
tags: ["論文","可信任AI","ISO 42005"]
source: hackmd
draft: true # 有 4 張圖片下載失敗，修好後重新匯入就會自動上線
---
## 格式
使用IEEE的格式

題目：AI 系統安全影響評估：多維度公平性、魯棒性與可解釋性分析

## THE ASSESSMENT LIST FOR TRUSTWORTHY ARTIFICIAL INTELLIGENCE (ALTAI)

## 42005各評估名詞定義

* **Accountability責任制**
is a state or responsibility of a person or entity for being answerable for actions, decisions or performance, including decisions made by AI systems.
**指個人或實體對其行為、決策或績效負有回應責任的狀態，包括 AI 系統所做的決策。**

```text=
ISO 23894
責任：指組織的特徵，也指系統的特性
* 組織的責任意味著組織對其決策和行動負責，通過解釋這些決策和行動，對管理機構、法律機構和更廣泛的利益相關者負責。
* 系統組織的責任涉及將實體的決策和行動追溯到該實體
```

* **Transparency透明度**
is the property of an organization or a system that appropriate information about activities, decisions and system properties are communicated to relevant interested parties in a comprehensive, understandable and accessible manner.

**透明度是指組織或系統的一種特性，即將有關活動、決策和系統屬性的適當資訊以全面、易懂且易於取得的方式傳達給相關利害關係人。**

For AI systems, information for system transparency can include aspects such as features, performance, limitations, components, procedures, measures, design goals, design choices and assumptions, data sources and labelling protocols.

對於 AI 系統而言，系統透明度的資訊可能包括特徵、性能、限制、組件、程序、措施、設計目標、設計選擇與假設、數據來源和標記協議等方面。

標準：ISO_IEC_DIS_12792

```text=
ISO 23894
透明度：既涉及操作人工智慧系統的組織的特徵，也涉及這些系統本身。
組織有時會透明地解釋它們如何應用這些系統,如何使用收集的數據,它們採取哪些措施來管理
人工智慧系統,了解和控制風險等等。人工智慧系統的透明度是為了向利益相關者提供有關系統
的適當資訊,以使他們能夠評估人工智慧系統的開發、運作和使用是否符合他們的目標。
```

* **Fairness and discrimination公平與歧視**
Fairness is described as being impartial and behaving without favouritism or discrimination.

**公平被描述為不偏不倚，且行為上無偏袒或歧視。**
Discrimination is described as the unjust or prejudicial treatment of different individuals, organizations, groups of individuals or societies.
**歧視則被描述為對不同個人、組織、群體或社會的不公正或帶有偏見的對待。**
```text=
ISO 23894
公平：不公平的結果可能有多種原因，如客觀函數中的偏見、不平衡的數據集，以及在訓練數據和向系統提供反饋時的人類偏見。不公平也可能由產品概念、問題制定或關於何時和何地部屬人工智慧系統的選擇引起。
```

* **Privacy隱私**

Privacy in a data-protection context means an individual has control over the collection and use of their PII and the assurance that their PII will remain confidential and not misused.
**在數據保護的背景下，隱私意味著個人對其個人身份資訊（PII）的收集和使用具有控制權，並保證其個人身份資訊將保持機密且不被濫用。**

Where AI systems use data that includes PII for their development, inputs or outputs, there is the potential for the AI system to have an impact on privacy. ISO/IEC 23894:2023, A.8 provides information on the objective of privacy, including collection, uses, disclosure and inference of personal data associated with AI systems.
**當 AI 系統在其開發、輸入或輸出中使用包含個人身份資訊的數據時，該 AI 系統可能會對隱私產生影響。ISO/IEC 23894:2023 的 A.8 部分提供了有關隱私目標的資訊，包括與 AI 系統相關的個人數據的收集、使用、披露和推論。**

```text=
ISO 23894
隱私目標
隱私與個人控制或影響與他們相關的資訊可以被誰收集、存儲和處理，以及這些資訊可以被誰披露有關。不當地收集、使用和披露個人資訊也可能對基本人權(如歧視和言論自由)產生直接影響
```

* **Reliability 可靠性**

ISO/IEC 22989:2022, 5.15.3 describes reliability as the ability of the AI system to perform correctly (i.e. the AI system fulfils stated requirements and demonstrates consistent intended behaviour and results ).
**ISO/IEC 22989:2022 的 5.15.3 將可靠性描述為 AI 系統正確執行的能力（即 AI 系統滿足已聲明的要求，並表現出一致的預期行為和結果）。**

For each identified relevant interested party, the organization should analyse the potential benefits and harms related to reliability when the AI system is used.
**針對每個已識別的相關利害關係人，組織應分析 AI 系統使用時與可靠性相關的潛在利益和危害。**

* **Safety安全性**

Safety refers to the property of an AI system that under defined conditions it does not lead to a state in which human life, health, wellbeing, property or the environment is endangered. The use of AI systems can introduce new safety issues. Refer to ISO/IEC 23894:2023 [4], A.10 for further information on the objective of safety.
**安全性指的是 AI 系統在特定條件下不會導致危及人類生命、健康、福祉、財產或環境的狀態。AI 系統的使用可能引入新的安全問題。欲了解有關安全性目標的更多資訊，請參考 ISO/IEC 23894:2023 [4] 的 A.10 部分。**

For each identified relevant interested party, the organization should analyse the potential benefits and harms related to safety when the AI system is used.
**針對每個已識別的相關利害關係人，組織應分析 AI 系統使用時與安全性相關的潛在利益和危害。**

```text=
ISO 23894
安全性目標
安全性與對一個系統在定義的條件下不會導致危及人類生命、健康、財產或環境的狀態的期望有關。
```

* **Safety安全性**

Safety refers to the property of an AI system that under defined conditions it does not lead to a state in which human life, health, wellbeing, property or the environment is endangered. The use of AI systems can introduce new safety issues. Refer to ISO/IEC 23894:2023 [4], A.10 for further information on the objective of safety.
**安全性指的是 AI 系統在特定條件下不會導致危及人類生命、健康、福祉、財產或環境的狀態。AI 系統的使用可能引入新的安全問題。欲了解有關安全性目標的更多資訊，請參考 ISO/IEC 23894:2023 [4] 的 A.10 部分。**

For each identified relevant interested party, the organization should analyse the potential benefits and harms related to safety when the AI system is used.
**針對每個已識別的相關利害關係人，組織應分析 AI 系統使用時與安全性相關的潛在利益和危害。**

```text=
ISO 23894
安全性目標
安全性與對一個系統在定義的條件下不會導致危及人類生命、健康、財產或環境的狀態的期望有關。
在AI的背景下，特別是在基於機器學習方法的人工智慧系統方面，應該考慮一些新的問題，如數據汙染、對抗性攻擊和模型竊取
```

* **Explainability可解釋性**

ISO/IEC 22989:2022, 5.15.16 describes explainability as the ability for a human to understand how the AI system arrives at a particular output. It also states that the outputs of some AI systems are more challenging to explain than others due to their level of complexity (e.g. the outputs of deep neural networks are more difficult to explain than the outputs of decision trees).
**ISO/IEC 22989:2022 的 5.15.16 將可解釋性描述為人類理解 AI 系統如何得出特定輸出的能力。該標準還指出，由於系統的複雜程度不同，某些 AI 系統的輸出比其他系統更難解釋（例如，深度神經網路的輸出比決策樹的輸出更難以解釋）。**

For each identified relevant interested party, the organization should analyse the potential benefits and harms related to explainability when the AI system is used.
**針對每個已識別的相關利害關係人，組織應分析 AI 系統使用時與可解釋性相關的潛在利益和危害。。**

* **Environmental impact環境影響**

AI systems use computational resources at varying levels: from modest amounts comparable to traditional systems, to such enormous amounts that they raise sustainability concerns [23]. Since the vast majority of AI systems run to traditional hardware, measuring the environmental impact can be challenging, but is not impossible [24].
**AI 系統使用的計算資源層次不一：從與傳統系統相當的少量資源，到引發可持續性關切的巨大資源需求 [23]。由於絕大多數 AI 系統運行於傳統硬體上，衡量其環境影響可能具挑戰性，但並非不可能 [24]。**

## Fair 公平性
* Demographic parity Ratio 人口統計平等比率

![AI 衝擊評估（碩士論文筆記） 圖 1](https://hackmd.io/_uploads/H1aB7WWkJe.png)

* Equalized Odds Ratio 均等機率比率

![AI 衝擊評估（碩士論文筆記） 圖 2](https://hackmd.io/_uploads/HyA87WZ1Jg.png)

#### 真陽性比率
![AI 衝擊評估（碩士論文筆記） 圖 3](https://hackmd.io/_uploads/SkOOXbb1Jg.png)

#### 假陽性比率
![AI 衝擊評估（碩士論文筆記） 圖 4](https://hackmd.io/_uploads/HkeY7ZWJkg.png)

## re-identification risk 重新識別風險
* prosecutor Risk 檢察官風險
* Journalist Risk 記者風險
* marketer Risk 行銷風險

## SHAP 可解釋性

了解特徵對於決策的影響，符合可解釋性

### 6/12 跑SHAP+論文撰寫

建議去找文獻佐證法規與治理、倫理與道德考量跟透明度的關聯，再解釋拆權重到透明度

### 5/15 問卷分析+論文
改題目 不要作者那些

### 5/8問卷分析

### 5/1 大方向的權重論文+問項權重

透明度從另外兩項拆進來
問責制再加上其他問項
看問卷要怎麼去做

### 4/24 修改研討會論文+整理問項

找到一個方式把權重訂下來
AHP 不一定是AHP 
問項權重 不要一樣 不要自己設定
看別人怎麼設定權重

### 4/17 計算方法說明

### 4/10 研討會論文完成+模型改評估TabularBERT

AI計算方法說明
程式(另外跟映璇講)

### 3/27 檢察官風險

### 3/20 中華電信+隱私調整+研討會論文完成

中華電信簡報調整
* 人力機構=>人工干預?
* 是否可自動化改為是否可以直接評估
* 標示讀取資料集還是模型
* 結果改用表格呈現，取到小數點後三位

### 3/13 隱私+研討會論文前三章

老師建議可以去看其他實驗室做到哪邊
看我們評估出來的結果如果比較不好的話看可以怎麼改進

### 3/6 隱私+研討會論文(3.5)

老師說可以先把套件pyarxaas下載下來 把不相容的地方call過來改
下載pyarxaas
setup.py，改pandas

### 2/27 金融科技力+研討會論文

聚焦在準確性、公平性、環境、可解釋性、隱私
另外人力機構和監督、問責制放在研究限制

### 2/20 AI impact assessment實作

* 資料集：UCI Adult，主要用於 二元分類問題，預測一個人的收入是否 >50K 美元。
* 模型：LogisticRegression
* 模型預處理：Pipeline

### 1/9 AIBOM查看 / ISO 42005 preDIS

能耗通常是後面考量的，可能要轉focus其他面向
如果他們有提供，就不用用CodeCarbon做

### 1/2 AI model建置 / 碳排放估算

AIBOM：看裡面有列出什麼資訊
AI預測環境：一樣繼續找看有沒有文獻
ISO 42005整理

### 12/26 AIBOM + 排版調整（頁碼）+ AI預測環境 + (撰寫Ch2.6問責性)

AIBOM：OWASP尚未釋出、Manifest有提出範例 
AI預測環境：LightGBM+SHAP => 先用CodeCarbon去做，把各個方向包成API寫，持續看論文
詢問問卷 ＝>精簡一版給老師看，放附錄

### 12/19 前三章口試準備

改一堆版本給老師

### 12/12 前三章完成 Environment工具實作

CodeCarbon要改找其他的工具，預測能耗的

### 12/05 前三章一半 有找到RTI待使用

### 11/21 Fairlearn修改 看ISO12792

ISO22989可以直接找 找到TRUSTWORTHY 可信任的定義

### 11/14 Safety論文 + 論文CH1

釐清安全性定義

42005針對透明度
文件上傳 針對系統使用權益上的資訊提供給使用者，從文件透過Chatgpt釐清有沒有涵蓋利害相關方
再去看 精神 怎麼做?

也要用23894、可信任AI(看是針對系統還組織)
先以可信任AI為主，但也要參考其他

### 11/7 Reliability論文提出的工具

分出那些用問卷就好，哪些需要工具
Robustness下周要記得再看一下

### 10/31 SHAP&LIME 比較

試試看用"透明度"去看算法  或其他面向
先列總表 ex:可解釋性：SHAP

### 10/24 SHAP 可解釋性

老師詢問：透明度定義、可解釋性定義

### 10/17 re-identification risk 重新識別風險(檢察官風險、記者風險) 哲瑋版本

### 10/10 re-identification risk 重新識別風險(檢察官風險、記者風險)

找哲瑋跟AI資安相關同學一起聽去識別技術

### 10/3 python實作

拿dataset、model有沒有問題
公平性 也可以實作
* 重新識別的風險 需要找到合適的公式 引用別人論文(可以問哲瑋)
* 透明度

最後再套入原本問卷可以實作的部分
比對兩者有沒有不一致

### 9/26 Algorithmic Impact Assessment tool

自評數量越少，提供的機制越好
Factor萃取的時候，自動化 演算法 實驗
找更多可以做成把問題自動化
這段可以放入related work

### 9/19 均等機率比率
Equalized Odds Ratio

下週看柔萱提供的Alogorithmic Impact Assessment tool

### 9/12 人口統計平等比率

下週會再看均等比率機率
Equalized Odds Ratio

再看看其他面向的算法，目前只有公平性

### 9/5 fairlearn機制報告

比數列出來
看結果（看他怎麼算）

式子列出來（兩個比率的算法）
fit屬於prevent

主要要去評估算出來的值是否正確
Fairlearn 找相關論文看

### 8/29 fairlearn工具實作

* 補fairlearn 機制
* 可以抽論述來做impact assessment
* Fairness的基本定義
在決策中，避免讓特定群體有不公平的偏見或歧視

### 8/15(四)

AI model
對應

比如透明度
別人用甚麼指標去算

隱私呢?

中華電信的計劃案 判斷AI model / 環境評估??

聚焦

### 7/18(四)

整理可信任AI的評估清單（自我評估表）
範圍跟持續時間比較像impact
看怎麼評估duration

### 7/10(四)

8大項與42005的對應
Nvivo Server 是什麼

找跟自己想要的有關係

### 7/9(三)

以論文方向
AI system impact assessment做差異

做influation

撈AI model做 impact assssment

鎖定生成式AI(不一定要，可以其他的)
