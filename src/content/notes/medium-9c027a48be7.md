---
title: "[Java]題目：程式設計找出1000以內的所有完全數(Perfect Number)"
description: "[Java]題目：程式設計找出1000以內的所有完全數(Perfect Number) 👆問題描述/Problem Description 輸入一個正整數，求所有的因數 說明：如…"
topic: dev
status: evergreen
tags: ["Perfect Numbers","Java"]
updated: 2021-07-14
source: medium
---

[Java]題目：程式設計找出1000以內的所有完全數(Perfect Number)

👆問題描述/Problem Description

輸入一個正整數，求所有的因數
說明：如24的因數為 1 2 3 4 6 8 12 24

👆主要用到的技術 / key technique

1.Scanner ：讀取使用者輸入的內容

2.for：迴圈

3.try catch：例外狀況處理(假如使用者輸入錯誤的資訊，將會執行catch包的程式碼)

👆程式碼/code

👆輸出結果/console

完全數

```
package test;
```

```
public class ex9 {
```

```
public static void main(String[] args) {
```

```
/*
```

```
題目：一個數如果恰好等於它的因子之和，這個數就稱為”完全數”。
```

```
例如6=1＋2＋3.程式設計找出1000以內的所有完全數。
```

```
ANS:
```

```
1.跑迴圈(1–1000)
```

```
a.找因數
```

```
b.把因數和相加
```

```
2.output(print結果)
```

```
*/
```

```
int sum=0;
```

```
for(int i=1;i<=1000;i++)
```

```
{
```

```
//跑1000個數
```

```
for(int j=1;j<i;j++)
```

```
{
```

```
//因為要找i的因數，所以j要跑到i
```

```
if(i%j==0)
```

```
{
```

```
sum=sum+j;
```

```
}
```

```
}
```

```
if(i==sum)
```

```
{
```

```
System.out.println(i);//print 完全數
```

```
}
```

```
sum=0;//sum要重置，重新計算
```

```
}
```

```
}
```

```
}
```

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

*原文發布於 [Medium](https://medium.com/@boomengineer/java-%E9%A1%8C%E7%9B%AE-%E7%A8%8B%E5%BC%8F%E8%A8%AD%E8%A8%88%E6%89%BE%E5%87%BA1000%E4%BB%A5%E5%85%A7%E7%9A%84%E6%89%80%E6%9C%89%E5%AE%8C%E5%85%A8%E6%95%B8-perfect-number-9c027a48be7)（2021-07-14）*
