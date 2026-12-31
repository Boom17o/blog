---
title: "[Java] 題目：求s=a+aa+aaa+aaaa+aa…a的值，其中a是一個數字。"
description: "[Java] 題目：求s=a+aa+aaa+aaaa+aa…a的值，其中a是一個數字。"
topic: dev
status: evergreen
tags: ["Java","Programming Languages","Coding","Code"]
updated: 2021-05-25
source: medium
---

```
package test;
```

```
import java.util.Scanner;
```

```
public class ex8 {
```

```
public static void main(String[] args) {
```

```
/*
```

```
題目：求s=a+aa+aaa+aaaa+aa…a的值，其中a是一個數字。假設a=2，
```

```
項次為3，則輸出結果的形式如：2+22+222=246；
```

```
以上題目是我改成比較容易看懂的方式
```

```
ANS:
```

```
1.設a,n
```

```
2.輸入a,n
```

```
3.跑迴圈(這個公式)
```

```
4.輸出結果
```

```
*/
```

```
int s=0;
```

```
int a,n;//declaration
```

```
int changeA;//changeA為儲存改變後的a(a*10+a)
```

```
Scanner input=new Scanner(System.in);
```

```
System.out.println(“請輸入a”);
```

```
a=input.nextInt();//get a
```

```
System.out.println(“請輸入n”);
```

```
n=input.nextInt();//get n
```

```
changeA=a;//把a的值丟進去，第一次可以計算
```

```
for(int i=0;i<n;i++)
```

```
{
```

```
s=s+changeA;
```

```
changeA=changeA*10+a;//a=a*10+a;
```

```
}
```

```
System.out.printf(“s=%d”,s);
```

```
}
```

```
}
```

![](https://cdn-images-1.medium.com/max/800/1*fhhILELgIhJkXc3iW_O3Tw.png)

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

*原文發布於 [Medium](https://medium.com/@boomengineer/java-%E9%A1%8C%E7%9B%AE-%E6%B1%82s-a-aa-aaa-aaaa-aa-a%E7%9A%84%E5%80%BC-%E5%85%B6%E4%B8%ADa%E6%98%AF%E4%B8%80%E5%80%8B%E6%95%B8%E5%AD%97-5e4f1f58e556)（2021-05-25）*
