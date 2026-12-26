---
title: "人工智慧跨域資安之應用（課堂筆記）"
description: "碩士課程的每週筆記：資安 CIA、IT 基礎設施、Wireshark 封包分析、網路診斷指令與 DoS 攻擊。"
topic: security
status: budding
tags: ["課程筆記","網路安全"]
source: hackmd
draft: true # 有 11 張圖片下載失敗，修好後重新匯入就會自動上線
---
助教email
t112c72013@ntut.org.tw
t112c53002@ntut.org.tw

## 2/29(四)

### 資安CIA

#### C 機密性 Confidentiality

**直觀**

駭客 能猜到 或是 盜用帳密

**小攻擊**

竊聽 <-對應防護-> 加密

偽裝網址 <-對應防護-> 安全教育、零信任技術(FIDO)

**厲害攻擊**

中間人(Man-in-the Middle程式) <-對應防護-> 安全程式、邊緣運算防護(SASE)

#### I 完整性 Integrity 

#### A 可用性 Availability

### IT Infrastructure / IT基礎設施

#### Service View Point
![人工智慧跨域資安之應用（課堂筆記） 圖 1](https://hackmd.io/_uploads/Hystx3a36.png)

#### 服務為基礎的資產評估
![人工智慧跨域資安之應用（課堂筆記） 圖 2](https://hackmd.io/_uploads/SyMEW2p26.png)

API Service 未來可能會更著重

#### Simple SMB Topology
![人工智慧跨域資安之應用（課堂筆記） 圖 3](https://hackmd.io/_uploads/rkl2f263T.png)

老師想法：
建立IT Infrastructure後一定會攻入，無法防禦
因TCP/IP有很多漏洞

### Wireshark packet sniffer basic

![人工智慧跨域資安之應用（課堂筆記） 圖 4](https://hackmd.io/_uploads/rkJCO3pna.png)

#### packet delivering in client server's Protocol layer

![人工智慧跨域資安之應用（課堂筆記） 圖 5](https://hackmd.io/_uploads/HJbQRhTh6.png)

作業

上傳
source port:443
destination port:64158
source address:140.124.13.105
destination address:140.124.94.175
mac source:6C:41:6a:ba:a5:3f
mac destination:04:d4:c4:6a:54:5b

![人工智慧跨域資安之應用（課堂筆記） 圖 6](https://hackmd.io/_uploads/HyovLT6np.png)

## 3/7(四)

老師上課網址：https://sites.google.com/view/ntutais01/courses/introduction?authuser=0

本次課程內容：
https://sites.google.com/mail.ntut.edu.tw/embacybersecurity/courses/tcpip-background?authuser=1

公正的證照：CISCO、CCNA、CCIP

![人工智慧跨域資安之應用（課堂筆記） 圖 7](https://hackmd.io/_uploads/ryXhXyP6T.png)

IP <-> router <-> server

## ipconfig
: show IP Address

## ping 8.8.8.8
: query DNS

## tracert : 網路診斷工具
:trace the routers and path to destination
我們經過4個router，才到DNS

![人工智慧跨域資安之應用（課堂筆記） 圖 8](https://hackmd.io/_uploads/HJ-CG1w6p.png)

![人工智慧跨域資安之應用（課堂筆記） 圖 9](https://hackmd.io/_uploads/Bktf8JvT6.png)

![人工智慧跨域資安之應用（課堂筆記） 圖 10](https://hackmd.io/_uploads/ryoPcyvaT.png)

## DoS攻擊由以下三種方式

* ICMP:Ping of death <-防禦->檢測IP，白名單(Treashhold)，用非監督式的方式決定

* UDP

* TCP

![人工智慧跨域資安之應用（課堂筆記） 圖 11](https://hackmd.io/_uploads/ryNyQewpT.png)

特色:SYN、TCP效能很差

用AI跟ML要看的是flow，因為flow才會構成行為
IDS、IPS
(flowbased)

SYN Flooding

1.SYN rate limit
2.代理
3.SDW (Software Defined Ware)

作業：舉出3個問題是可以被AI或ML方法解決

## 3/14(四)

2.假消息詐騙 => 警政署? 資安?
3.如何防止阿罵被詐騙???(之前有一個[陳文茜的新聞](https://www.blocktempo.com/fraud-syndicate-pretended-to-be-sisy-chen-and-defrauded-30-million/)) (報告情境範例)

報告:找到一個真實的情境(網路攻擊、詐騙)，套用我們這六週使用的ML Tool去解決

發文人|出處|內容關鍵字|

decision tree(決策樹)

Data-preprocessing => 類似Orange 3
(SDK)

* RPA
* Google Looker Studio
* Alteryx

* Simple ML for Sheets

## 3/28(四)

AI的基礎為**機率、線性代數、微積分**

1. Training
2. Validation
3. Test

小心不要Training到Test data,99%都是假的

參考網址：https://developers.google.com/machine-learning/decision-forests/practice?hl=en

報告:找到一個真實的情境(網路攻擊、詐騙)，套用我們這六週使用的ML Tool去解決

除了詐騙或攻擊，AI還可以應用在哪?想用哪個Machine Learning解決?
Classfation?Programming?
比較實際的話分數較高

4/11(四) 林老師

LLM
* FinTune(硬體)
* RAG(LangChain)
