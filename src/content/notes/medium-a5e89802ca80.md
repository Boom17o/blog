---
title: "[Java]題目：統計各字元數量"
description: "[Java]題目：統計各字元數量"
topic: dev
status: evergreen
tags: ["Code","Coding","Programming","Java"]
updated: 2021-05-19
source: medium
---

```
package test;
```

```
import java.util.Scanner;
```

```
public class ex7 {
```

```
public static void main(String[] args) {
```

```
/*題目：輸入一行字元，分別統計出其英文字母、空格、數字和其它字元的個數。
```

```
1.宣告變數(英文字母、空格、數字、其他..)
```

```
2.設定條件
```

```
3.輸出結果
```

```
*一行字元要用字串接收，nextLine()
```

```
*字串轉字元，查ASCII碼(如下)
```

```
*英文(65–90,97–122)、空格(32)、數字(48–57)、其他(else)
```

```
*/
```

```
int eng=0;//英文字母
```

```
int space=0;//空格
```

```
int num=0;//數字
```

```
int others=0;//其他字元
```

```
Scanner input=new Scanner(System.in);
```

```
System.out.println(“請輸入一行字元”);
```

```
String s=input.nextLine();//接收字元
```

```
//把字串丟到字元(char)陣列
```

```
char[] str=s.toCharArray();
```

```
//拿裡面的字元看是否在範圍內，並且做統計
```

```
for(int i=0;i<str.length;i++)
```

```
{
```

```
if(str[i]==32)
```

```
{
```

```
space++;
```

```
}
```

```
else if((str[i]>=65&&str[i]<=90)||(str[i]>=97&&str[i]<=122))
```

```
{
```

```
eng++;
```

```
}
```

```
else if(str[i]>=48&&str[i]<=57)
```

```
{
```

```
num++;
```

```
}
```

```
else
```

```
{
```

```
others++;
```

```
}
```

```
}
```

```
//print
```

```
System.out.printf(“英文：%d\n空格：%d\n數字：%d\n其他：%d\n”,eng,space,num,others);
```

```
}
```

```
}
```

![](https://cdn-images-1.medium.com/max/800/1*0XHT6V89iVAEgCYMw_o_kQ.png)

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

*原文發布於 [Medium](https://medium.com/@boomengineer/java-%E7%B5%B1%E8%A8%88%E5%90%84%E5%AD%97%E5%85%83%E6%95%B8%E9%87%8F-a5e89802ca80)（2021-05-19）*
