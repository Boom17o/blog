---
title: "[Python]Simple Perceptron簡單感知機"
description: "🔥題目要求 實作Perceptron演算法 並展示階段分割成果、收斂曲線 先簡單說明Perceptron感知機，是一個最基本的神經網路模型，主要用於二元分類問題。從下圖可以看到，…"
topic: ai
status: evergreen
tags: ["Python","Perceptron"]
updated: 2025-03-19
source: medium
---

🔥題目要求

實作Perceptron演算法

並展示階段分割成果、收斂曲線

---

先簡單說明Perceptron感知機，是一個最基本的神經網路模型，主要用於二元分類問題。從下圖可以看到，紅色點點跟藍色點點分別代表著不同的類別，而Perceptron的目標就是要找到一條合適的直線，可以恰好將紅色點點跟藍色點點分成兩邊，這條恰好切分兩邊的直線會被叫做PLA。

![](https://cdn-images-1.medium.com/max/800/1*AlewbVdxcjddo2Dhlr6jPA.png)

🔥code

🔥執行結果

縱軸是Error，錯誤分類的資料數量；橫軸是迭代次數，這張圖可以看到在第四次已經沒有錯誤分類的資料，所以總共進行4次迭代，找到PLA。

![](https://cdn-images-1.medium.com/max/800/1*3uULq2hugRhprvRRVwTjyQ.png)

![](https://cdn-images-1.medium.com/max/800/1*AlewbVdxcjddo2Dhlr6jPA.png)

🔥實作心得

實作時可以發現每次模型跑出的迭代次數都不一樣，這個迭代次數就是代表我們進行了多少次切分，最終成功找到 **PLA（Perceptron Learning Algorithm）**的分類邊界，這顯現了**PLA演算法的隨機性**。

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

*原文發布於 [Medium](https://medium.com/@boomengineer/python-simple-perceptron%E7%B0%A1%E5%96%AE%E6%84%9F%E7%9F%A5%E6%A9%9F-d10311f1f3ba)（2025-03-19）*
