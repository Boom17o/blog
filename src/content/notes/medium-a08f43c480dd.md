---
title: "[Java]題目：最大公因數/最小公倍數"
description: "[Java]題目：最大公因數/最小公倍數"
topic: dev
status: evergreen
tags: ["Java","Programming","Code"]
updated: 2021-05-17
source: medium
---

```
package test;
```

```
import java.util.Scanner;
```

```
public class ex6 {
```

```
public static void main(String[] args) {
```

```
/*
```

```
題目：輸入兩個正整數m和n，求其最大公約數和最小公倍數。
```

```
ANS:
```

```
輾轉相除法
```

```
1.設r=a/b的餘數,若r=0,b為ans
```

```
2.互換.a<-b,b<-r
```

```
兩數的乘積=兩數的最大公因數*最小公倍數
```

```
*/
```

```
int m,n,temp=1,r=1;//temp為暫時儲存的數(交換需要),r為餘數
```

```
int bigIn=0;//最大公因數
```

```
int small=0;//最小公倍數
```

```
Scanner input=new Scanner(System.in);
```

```
System.out.println(“請輸入兩個正整數”);
```

```
m=input.nextInt();//儲存m
```

```
n=input.nextInt();//儲存n
```

```
small=m*n;//兩數的乘積
```

```
if(n>m)
```

```
{
```

```
//交換，我們要保持第一個數為較大的數
```

```
temp=m;
```

```
m=n;
```

```
n=temp;
```

```
}
```

```
//輾轉相除法
```

```
try
```

```
{
```

```
r=m%n;//先算，才不會進去的時候r=1
```

```
while(r!=0)
```

```
{
```

```
//輾轉相除法
```

```
m=n;
```

```
n=r;
```

```
r=m%n;
```

```
}
```

```
bigIn=n;//最後temp為0時，n為最大公因數
```

```
small/=bigIn;//small=small*bigIn 最小公倍數=兩數的乘積/最大公因數
```

```
System.out.printf(“最大公因數：%d\n最小公倍數：%d”,bigIn,small);
```

```
}
```

```
catch(ArithmeticException e)
```

```
{
```

```
if(bigIn==0||small==0)
```

```
{
```

```
System.out.printf(“最大公因數：%d\n最小公倍數：%d”,1,small);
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
}
```

![](https://cdn-images-1.medium.com/max/800/1*RHz83MfMtjFOes1-ML9IqQ.png)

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

*原文發布於 [Medium](https://medium.com/@boomengineer/java-%E6%9C%80%E5%A4%A7%E5%85%AC%E5%9B%A0%E6%95%B8-%E6%9C%80%E5%B0%8F%E5%85%AC%E5%80%8D%E6%95%B8-a08f43c480dd)（2021-05-17）*
