---
title: "AI TRiSM：AI 信任、風險與安全管理"
description: "整理 Gartner 對 AI TRiSM 的定義與四大支柱、為什麼它成為趨勢，以及 AI RMF、SIEM、GRC 等實踐方式。"
topic: ai-governance
status: budding
tags: ["AI治理","Gartner"]
featured: true
source: hackmd
draft: true # 有 6 張圖片下載失敗，修好後重新匯入就會自動上線
---
## Garner 對於AI TRiSM官方定義

AI trust, risk and security management (AI TRiSM) ensures AI model governance, trustworthiness, fairness, reliability, robustness, efficacy and data protection. This includes solutions and techniques for model interpretability and explainability, AI data protection, model operations and adversarial attack resistance.

人工智慧信任、風險和安全管理（AI TRiSM）確保人工智慧模型治理、可信賴性、公平性、可靠性、穩健性、有效性和資料保護。這包括模型可解釋性和可解釋性、人工智慧資料保護、模型操作和對抗攻擊抵抗的解決方案和技術。

## 四大支柱定義

[Understanding AI TRiSM (Trust, Risk, and Security Management) and The 4 Main Pillars](https://medium.com/@techburn/understanding-ai-trism-trust-risk-and-security-management-and-the-4-main-pillars-87d2b2b3035c)

The 4 Main Pillars of AI TRiSM
AI TRiSM relies on four fundamental pillars to achieve its goals:

Explainability and Model Monitoring: This pillar focuses on understanding how an AI model arrives at its decisions. Techniques like explainable AI (XAI) methods and continuous monitoring help ensure transparency and identify potential biases or drifts in the model’s behavior.
ModelOps: It involves managing the entire lifecycle of an AI model. This includes tasks like deployment, monitoring, retraining, and governance. ModelOps ensures the model stays relevant, performs optimally, and adapts to changing environments.
AI Application Security (AI AppSec): This pillar concentrates on securing AI applications and their data against various threats. It involves securing the infrastructure, data pipelines, and the model itself from unauthorized access, manipulation, or attacks.
Model Privacy: This pillar addresses data privacy concerns surrounding AI models. It involves adhering to data governance regulations, minimizing data collection and usage, and implementing techniques like differential privacy to protect sensitive information.

AI TRiSM 的 4 個主要支柱
AI TRiSM 依靠四個基本支柱來實現其目標：

* 可解釋性和模型監控：此支柱著重於理解**人工智慧模型如何做出決策**。可解釋的人工智慧 (XAI) 方法和持續監控等技術有助於確保透明度並識別模型行為中的潛在偏差或偏差。

* ModelOps：涉及管理**人工智慧模型的整個生命週期**。這包括部署、監控、再培訓和治理等任務。 ModelOps 確保模型保持相關性、最佳性能並適應不斷變化的環境。

* 人工智慧應用程式安全（AI AppSec）：該支柱專注於**保護人工智慧應用程式及其資料免受各種威脅**。它涉及保護基礎設施、資料管道和模型本身免受未經授權的存取、操縱或攻擊。

* 模型隱私：此支柱解決了圍繞**人工智慧模型的資料隱私問題**。它涉及遵守資料治理法規、最大限度地減少資料收集和使用，以及實施差異隱私等技術來保護敏感資訊。

AI TRiSM 的四大支柱是：

可解釋性和模型監控：人工智慧模型如何處理資訊並做出決策。
ModelOps：人工智慧模型在部署後如何不斷改進、測試和更新。
AI AppSec：如何保護 AI 應用程式及其資料的安全。
隱私：人工智慧模型如何遵守資料治理實踐。

https://abnormalsecurity.com/glossary/ai-trism

## Garner 2024 report

from 2024-gartner-top-strategic-technology-trends-ebook.pdf

![AI TRiSM：AI 信任、風險與安全管理 圖 1](https://hackmd.io/_uploads/S1-6DLLxR.png)

### AI TRiSM (AI Trust, Risk and Security Management) 定義

支持AI模型治理、可信賴度、公平性、可靠性、韌性、透明度和數據保護

### AI TRiSM Technology

#### AI TRiSM Technology Components

內容異常檢測、數據保護、應用安全、解釋性和透明度、模型管理、模型操作以及對抗性抵抗

#### AI Systems (Model, Applications, Agents)

組織治理涉及隱私、公平性、偏見控制以及測量、工作流程和政策。

* AI系統使用者需要獲取這項技術以填補建造者/擁有者解決方案的空白 
* 責任專屬於建造者/擁有者

![AI TRiSM：AI 信任、風險與安全管理 圖 2](https://hackmd.io/_uploads/B1bJ_IUe0.png)

### Gartner 預測

到2026年，應用TRiSM控制於AI應用的企業，將通過消除80%的錯誤和非法信息，提高決策的準確性。

### Why trending? 為什麼現在是趨勢?

* 積極使用AI TRiSM控制的組織能夠將更多AI項目投入生產，獲得更大的商業價值，並體驗到更高的模型精度和一致性。
* 這些組織通過TRiSM管理的AI模型可以在決策中加強偏見控制，提升AI應用的公平性。
* 要始終通過模型監控來測試AI模型的可解釋性，確保在模型運作期間原始解釋和理解能持續有效。

### How to get started? 如何開始?

* 應建立一個任務組或專門單位來管理AI TRiSM的努力
* 跨組織有效管理頂尖的工具組合作為全面AI TRiSM計劃的一部分。
* 制定可接受的使用政策，並建立一個系統來有條不紊地記錄和批准對AI模型的訪問以及實際使用的證明。

到2026年，應用TRiSM控制於AI應用的企業，將通過消除80%的錯誤和非法信息，提高決策的準確性。

## AI RMF為AI TRiSM的實踐範例

https://www.linkedin.com/pulse/ai-trism-future-trust-risk-security-visibility-deep-r1sfe?trk=public_post_main-feed-card_reshare_feed-article-content

## 智能自動化可參考ATERA
https://www.linkedin.com/pulse/ai-trism-future-trust-risk-security-visibility-deep-r1sfe?trk=public_post_main-feed-card_reshare_feed-article-content

## 安全信息和事件管理（SIEM）系統

這些系統可以監控和分析AI活動，以檢測可能表明安全威脅或AI性能故障的異常行為。

## 治理、風險管理與合規（GRC）平台

這些平台幫助組織確保其AI系統符合法律和監管標準以及內部政策。

## Securing Data+AI: Playbook for Trust, Risk, and Security Management (TRiSM) 
！記得看[影片](https://gateway.on24.com/wcc/eh/4397020/lp/4409946/securing-dataai-playbook-for-trust-risk-and-security-management-trism)

[**Topic ：Securing Data+AI: AI Trust, Risk, and Security Management (TRiSM)  Aspects**](https://www.youtube.com/watch?v=XOzy3ZlCwX8)

* 講師：Rehan Jalil / CEO, Securiti AI

![AI TRiSM：AI 信任、風險與安全管理 圖 3](https://hackmd.io/_uploads/HyfI3HclA.png)

* Gen AI's annual potential impact across industries

![AI TRiSM：AI 信任、風險與安全管理 圖 4](https://hackmd.io/_uploads/H1gE6BqeR.png)

生成是AI對產業每年的潛在影響
2.6-4.4兆 / 來源： McKinsey & Company

Gartner的report提到2026以前會提升50%的採用率

* Poll：Which Risks GenAI are you most worried about?

![AI TRiSM：AI 信任、風險與安全管理 圖 5](https://hackmd.io/_uploads/B1pW0BqxR.png)

/ 來源： Gartner IT Executives Webinar Poll (2023/8), n=713799579

* From Fear to Control: 5-Step Approach to AI TRiSM 從恐懼到控制：AI TRiSM的五步驟

![AI TRiSM：AI 信任、風險與安全管理 圖 6](https://hackmd.io/_uploads/rJEjI89gC.png)

步驟1：發現並編目AI模型

* 在公共雲、SaaS應用和私有環境中自動發現所有活躍的AI模型，包括生產和非生產環境中的模型。
* 通過評估，收集您的SaaS應用和內部項目中運作的AI模型的全面細節。
* 編目您全部環境中存在的所有AI模型，確保對您AI領域的每一個方面，包括陰影AI，都有視覺上的了解。

步驟2：評估並分類AI模型風險

* 根據全球監管要求，評估來自IaaS和SaaS的數據和AI模型風險，並對AI模型進行分類。
* 對流行的開源和商業AI模型進行風險評級，包括：
    * 有毒性/惡意程度
    * 偏見
    * 效率（例如，訓練能耗、推論運行時間）
    * 版權考慮因素
    * 誤傳/幻覺風險

步驟3：繪製並監控數據+AI流程

* 瞭解AI模型與以下方面的關係：
    * 數據來源
    * 數據處理
    * 數據流程
    * 供應商/SaaS
    * 潛在風險
    * 合規義務等。

步驟4：實施數據+AI控制

* 在模型輸入和輸出上建立數據控制，保護敏感數據在其生命周期中的安全。
* 安全地將數據引入AI模型，符合企業數據政策和權限。
* 在提供給AI模型之前，進行數據分類、隱瞞/匿名化和數據清洗。

步驟5：自信地遵守

* 根據NIST AI風險管理框架、歐盟AI法案等全球AI標準進行合規檢查。通過持續的合規評估，保持領先地位，減少法律和聲譽風險。
    * 全球AI法規的廣泛圖書館
    * 對與全球AI法規相關的技術控制進行自動合規檢查，包括NIST AI風險管理框架、歐盟AI法案、數據和AI法案、AI法案等。
    * AI ROPA報告
