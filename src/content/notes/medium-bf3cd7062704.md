---
title: "[Java]請輸入五個整數，判斷有幾個奇數、偶數"
description: "輸出結果： 程式碼： package college; import java.util.Scanner; public class OddEven { public static…"
topic: dev
status: evergreen
tags: ["Java","Eclipse","Integer","Odd","Even"]
updated: 2020-10-28
source: medium
---

**輸出結果：**

![](https://cdn-images-1.medium.com/max/800/1*PeOoKmyf_8qmWbSvX7B34g.png)

---

**程式碼：**

package college;

import java.util.Scanner;

public class OddEven {

public static void main(String[] args) {

// TODO Auto-generated method stub

// 題目：請輸入五個整數，判斷有幾個奇數、偶數

int a, odd = 0, even = 0;// 用來儲存輸入的數、奇數、偶數

Scanner input = new Scanner(System.in);// 可讀取輸入的字

System.out.println(“請輸入5個整數”);

for (int i = 0; i < 5; i++) {

a = input.nextInt();

if (a % 2 == 0) {// 如果a除以2的餘數為零，偶數個數加一

even++;

} else {// 如果a除以2的餘數為不為0(也就是為1)，奇數個數加一

odd++;

}

}

System.out.printf(“奇數：%d,偶數：%d”, odd, even);

}

}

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

*原文發布於 [Medium](https://medium.com/@boomengineer/java-%E8%AB%8B%E8%BC%B8%E5%85%A5%E4%BA%94%E5%80%8B%E6%95%B4%E6%95%B8-%E5%88%A4%E6%96%B7%E6%9C%89%E5%B9%BE%E5%80%8B%E5%A5%87%E6%95%B8-%E5%81%B6%E6%95%B8-bf3cd7062704)（2020-10-28）*
