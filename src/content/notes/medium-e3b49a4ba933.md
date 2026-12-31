---
title: "[Java]題目：條件運算子"
description: "運算子/算術運算子/條件運算子 1. 首先先來釐清一下，在程式中我們需要進行各種計算，而計算就會需要\"運算子\"的協助，以下先簡單介紹這兩種 2. 在數學中常見的運算子為\"加減乘除\"…"
topic: dev
status: evergreen
tags: ["Java","Programming","Programming Languages","Coding"]
updated: 2021-05-08
source: medium
---

運算子/算術運算子/條件運算子

1. 首先先來釐清一下，在程式中我們需要進行各種計算，而計算就會需要"**運算子**"的協助，以下先簡單介紹這兩種
2. 在數學中常見的運算子為"加減乘除"，Java的加減乘除即用"+,-,*,/"，而這些都稱為**算術運算子**
3. 這題用到的**條件運算子**，就是當我們在設定條件的時候可以使用，例如"成績如果在60分以上，顯示及格"、"成績如果低於60，顯示不及格"

```
System.out.println(score>=60? "及格":"不及格");
```

而下圖中的寫法為

```
System.out.println(score>=90?”A”:(score>=60?”B”:”C”));
```

進行兩次比較的條件運算子，『如果成績在90分以上，顯示A，90分以下的到：右邊再次進行條件比較』→『如果成績在60分以上(也就是60–89分)，顯示B，其他(60分以下)顯示C』

```
package test;
```

```
import java.util.Scanner;
```

```
public class ex5 {
```

```
public static void main(String[] args) {
```

```
/*
```

```
題目：利用條件運算子的巢狀來完成此題：
```

```
學習成績>=90分的同學用A表示，
```

```
60–89分之間的用B表示，
```

```
60分以下的用C表示。
```

```
ANS:條件運算子，基本語法(5>3)?”YES”:”NO”->YES
```

```
*/
```

```
System.out.println(“請輸入學習成績”);
```

```
Scanner input=new Scanner(System.in);
```

```
int score =input.nextInt();//儲存成績
```

```
System.out.println(score>=90?”A”:(score>=60?”B”:”C”));
```

```
}
```

```
}
```

![](https://cdn-images-1.medium.com/max/800/1*dis-P_baA0NVz43ElJ_5kA.png)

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

*原文發布於 [Medium](https://medium.com/@boomengineer/java-%E9%A1%8C%E7%9B%AE-%E6%A2%9D%E4%BB%B6%E9%81%8B%E7%AE%97%E5%AD%90-e3b49a4ba933)（2021-05-08）*
