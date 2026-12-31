---
title: "[Java]淺談JDK、JRE、JVM"
description: "最近在開發Web時，跟同事討論到開發需要JDK、eclipse，那開發的話還需要JRE嗎？ 不曉得為什麼每個同事的答案都不太一樣，而我只知道JDK是開發需要，JRE讓電腦可以執行J…"
topic: dev
status: evergreen
tags: ["Java","Jdk","Jre","JVM","Software Engineering"]
updated: 2021-11-22
source: medium
---

最近在開發Web時，跟同事討論到開發需要JDK、eclipse，那開發的話還需要JRE嗎？

不曉得為什麼每個同事的答案都不太一樣，而我只知道JDK是開發需要，JRE讓電腦可以執行Java程式，JVM就是一個虛擬機在執行Java程式時會與它有關係

所以就來研究一下JDK、JRE、JVM之間的關係，並且把書上、網路上看到的東西整理一下寫成筆記，如果有誤，還請大師們多多指教，謝謝😄

---

簡單整理一下JDK、JRE、JVM之間的關係，詳見下圖

![](https://cdn-images-1.medium.com/max/800/1*c8aJgleUo8BS4cMwYy1kJQ.jpeg)

**⚡️JDK (**Java Development Kit)

Java程式設計師使用的開發工具，包含**Java開發工具包、JVM與Java函示庫。**

適用對象：任何想**開發Java程式**的人

**⚡️JRE (**Java Runtime Environment**)**

只有**JVM與Java函示庫**

適用對象：任何需要**執行Java程式**的人

**⚡️JVM (**Java Virtual Machine**)**

內含在JDK與JRE中

JVM讓Java可以跨平台使用，因為Java虛擬機可以將程式碼編譯後轉為bytecode(位元組碼)，類似1001101這種電腦看得懂的機器語言

---

其他等我以後更深入了解之後再補充，哈

written by Boom / 2021.11.22

```
謝謝你的閱讀:)
如果你喜歡我的分享
歡迎底下留言
期待與更多優秀的夥伴交流😄------------------------------------------------
如果願意給我一些小小鼓勵，請給我1-10個拍手
如果覺得文章對你有點幫助，請給我11-20個拍手
如果想看更多程式的相關文章，請長按拍手按鈕(50個拍爆)讓我知道唷👏最後，如希望持續追蹤我的最新文章，請不要忘記追蹤 Boom ⭐️ 程式自學之旅 謝謝~🙌
```

---

*原文發布於 [Medium](https://medium.com/@boomengineer/java-%E6%B7%BA%E8%AB%87jdk-jre-jvm-9e1fcc48213a)（2021-11-22）*
