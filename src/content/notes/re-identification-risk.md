---
title: "重新識別風險（Re-identification Risk）"
description: "去識別化資料的兩種重新識別風險模型：檢察官風險（Prosecutor risk）與記者風險（Journalist risk）。"
topic: ai-governance
status: seedling
tags: ["隱私","去識別化"]
source: hackmd
draft: true # 有 1 張圖片下載失敗，修好後重新匯入就會自動上線
---
## Prosecutor risk 檢察官風險
當攻擊者知道目標個體是否在資料集中（DF, Data File）

![重新識別風險（Re-identification Risk） 圖 1](https://hackmd.io/_uploads/rkuBdzbkJx.png)

## Journalist 記者風險

## Examples of Prosecutor and Journalist

Sidebar 16.1: Prosecutor 和 Journalist 風險的範例

以下是真實的例子，用來說明何時適用每種類型的風險：

安大略省的出生登記，稱為 BORN，披露了有關新生兒及其母親健康的數據集，用於特定目的，包括研究和公共衛生調查。通常，整個人口數據集會被披露，或者所有符合特定標準（例如，出生地點或日期）的人員資料都會被披露。因為這個登記冊實際上包含了整個省的人口數據（即，所有出生的記錄），攻擊者將確定任何一位母親的資料都在這個公開的數據集中。在這種情況下，適用 Prosecutor 風險。然而，如果登記冊中的數據只公開了隨機樣本，那麼適用的是 Journalist 風險，因為攻擊者無法確定任何特定母親或嬰兒是否包含在該樣本中。

辦公室中的研究：某些員工志願參與研究，這參與過程無法隱藏。例如，參與員工可能需要請假來進行測試，或參加焦點小組討論會。在這種情況下，員工之間或潛在的攻擊者可能知道誰參與了研究，因此參與者的數據在數據集中。在這種情況下，即使數據集只是樣本，Prosecutor 風險仍然適用。

醫院急診病人的數據：如果公開了所有急診病人的數據，Prosecutor 風險就適用。原因是，如果攻擊者知道某位病人去了急診室，攻擊者就會知道該病人的數據在公開的數據集中。然而，如果只公開了患有類似流感症狀病人的數據，而攻擊者無法確定目標是否患有流感，這樣的情況就適用 Journalist 風險。

政府健康保險公司：決定將 10% 隨機樣本的病人健康信息作為公開數據集。在這種情況下，Journalist 風險適用，因為攻擊者不知道樣本中的誰是隨機選中的，病人自己也不會知道是否在該樣本中。
