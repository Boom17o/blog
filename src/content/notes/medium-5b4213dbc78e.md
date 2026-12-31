---
title: "[Java]題目：計算1到20的階乘。請使用long型態，並以表格顯示結果"
description: "輸出結果： 在這邊使用cmd進行測試(因為跟別人借電腦寫文章XD) 思考過程： input(輸入) 1!=1 2!=1x2 3!=1x2x3 …(以此類推)... 要讓他們跑120…"
topic: dev
status: evergreen
tags: ["Java","Programming","程式設計","Programmer","程式自學"]
updated: 2020-12-15
source: medium
---

**輸出結果：**

在這邊使用cmd進行測試(因為跟別人借電腦寫文章XD)

![](https://cdn-images-1.medium.com/max/800/1*j6UPr-tdWGZ6RIJZ4bdidw.png)

---

**思考過程：**

**input(輸入)**

1!=1

2!=1x2

3!=1x2x3

…(以此類推)...

要讓他們跑1-20的階層→**迴圈跑20次**

*程式碼：*

*for(long i=1;i=1;j — )
 {
 ans=ans*j;
 }*

**output(輸出)**

要輸出每次的答案

1!=answer;

for(long i=1;i=1;j — )
 {
 ans=ans*j;
 }
 System.out.printf(“%d!=%d\n”,i,ans);//long要用%d表示
 ans=1;//幫ans回到1，這樣才能重新計算
 }

---

**程式碼：**

package ch5;

public class Test513 {

public static void main(String[] args) {

 /*程式藝術設計5.13計算1到20的階乘。請使用long型態，並以表格顯示結果*/
 
 long ans=1;//answer 任何階層都有一
 
 for(long i=1;i=1;j — )
 {
 ans=ans*j;
 }
 System.out.printf(“%d!=%d\n”,i,ans);//long要用%d表示
 ans=1;//幫ans回到1，這樣才能重新計算
 }

}

}

---

**心得&結語：**

**基本題**，用到兩個迴圈算是不太難，稍微要想一下而已。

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

*原文發布於 [Medium](https://medium.com/@boomengineer/java-%E9%A1%8C%E7%9B%AE-%E8%A8%88%E7%AE%971%E5%88%B020%E7%9A%84%E9%9A%8E%E4%B9%98-%E8%AB%8B%E4%BD%BF%E7%94%A8long%E5%9E%8B%E6%85%8B-%E4%B8%A6%E4%BB%A5%E8%A1%A8%E6%A0%BC%E9%A1%AF%E7%A4%BA%E7%B5%90%E6%9E%9C-5b4213dbc78e)（2020-12-15）*
