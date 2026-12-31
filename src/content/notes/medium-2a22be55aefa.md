---
title: "[Java] 專案開發 List list = new ArrayList 使用原因討論"
description: "[Java] 專案開發 List list = new ArrayList 使用原因討論 在專案中看到使用的方法為 但我就很疑惑為什麼不是直接new一個List ↓ 後來找一些資料…"
topic: dev
status: evergreen
tags: ["Java","Arraylist","Programming","Coding","Side Project"]
updated: 2021-06-06
source: medium
---

[Java] 專案開發 List list = new ArrayList 使用原因討論

在專案中看到使用的方法為

```
List list = new ArrayList<Entity>();
```

但我就很疑惑為什麼不是直接new一個List ↓

```
List list= new List<Entity>();
```

後來找一些資料以及實作上才發現在專案中常常會使用到ArrayList/LinkedList

而ArrayList和LinkedList適用於不同種情境(這攸關到時間複雜度)

假設今天我們用宣告list為ArrayList的型態

```
ArrayList list=new ArrayList<Entity>();
```

那麼我們要再轉成LinkedList就無法轉過去

```
<error>
```

```
list=new LinkedList<Entity>();
```

在專案中有時會有另一種使用情境

－使用LinkedList

```
List list = new LinkedList<Entity>();
```

所以我們宣告list為List型態，才能夠承接new LinkedList/new ArrayList

---

2021.06.06/wirtten by Boom

```
謝謝你的閱讀:)
如果你喜歡我的分享
歡迎底下留言
期待與更多優秀的夥伴交流😄------------------------------------------------
如果願意給我一些小小鼓勵，請給我1-10個拍手
如果覺得文章對你有點幫助，請給我11-20個拍手
如果想看更多程式的相關文章，請長按拍手按鈕(50個拍爆)讓我知道唷👏
最後，如希望持續追蹤我的最新文章，請不要忘記追蹤 Boom ⭐️ 程式自學之旅 謝謝~🙌
```

---

*原文發布於 [Medium](https://medium.com/@boomengineer/java-%E5%B0%88%E6%A1%88%E9%96%8B%E7%99%BC-list-list-new-arraylist-%E4%BD%BF%E7%94%A8%E5%8E%9F%E5%9B%A0%E8%A8%8E%E8%AB%96-2a22be55aefa)（2021-06-06）*
