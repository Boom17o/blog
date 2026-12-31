---
title: "[Java]題目：輸入一個5位數的整數，請反轉輸出。(EX：12345變成54321)"
description: "輸出結果： 一開始程式會印出這行字 65243是我手動輸入 接著會反轉輸出 思考過程： 我的想法是先想要input(輸入)什麼 接著在紙上寫下12345 再去思考output(輸出…"
topic: dev
status: evergreen
tags: ["Java","Reverse","Reverse Engineering","Int","Programming"]
updated: 2020-11-19
source: medium
---

**輸出結果：**

![一開始程式會印出這行字](https://cdn-images-1.medium.com/max/800/1*dUaHJr_SktbsccwSlS9x8w.jpeg)

*一開始程式會印出這行字*

![65243是我手動輸入](https://cdn-images-1.medium.com/max/800/1*OPEWBcOPlQpOpHByNCo0Ig.jpeg)

*65243是我手動輸入*

![接著會反轉輸出](https://cdn-images-1.medium.com/max/800/1*8ROZYouS4f8traHkiGSeNg.jpeg)

*接著會反轉輸出*

---

**思考過程：**

我的想法是**先想要input(輸入)什麼**

接著在紙上寫下12345

**再去思考output(輸出)什麼**

在12345的下方寫下54321

接著再去思考要怎麼讓12345變成54321

+?-?*?/?%?

後來想到了假設12345/10000=1，就可以取出1

12345%10000=2345，2345/1000=2，可以取出2，那還要*10再把他加進去才能倒轉成功

//順帶一提程式碼中的A%B=餘數

...接著以此類推，所以就把這個土法煉鋼法想完了

---

**程式碼：**

package college;

import java.util.Scanner;

public class ReverseInt {

public static void main(String[] args) {

// TODO Auto-generated method stub

//題目：輸入一個5位數的整數，請反轉輸出。(EX：12345變成54321)

int a,result;//a:被輸入的五位數

Scanner input=new Scanner(System.in);

System.out.println(“請輸入一個五位數”);

a=input.nextInt();

result=a/10000;

//土法煉鋼法

result=a/10000;

result=result+((a%10000)/1000)*10;

result=result+(a%1000/100)*100;

result=result+(a%100/10)*1000;

result=result+(a%10)*10000;

System.out.println(result);

}

}

---

**心得&結語：**

在解這題的時候覺得蠻好玩的(好玩在哪XD)，不過這題算是比較簡單、基礎的題目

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

*原文發布於 [Medium](https://medium.com/@boomengineer/java-%E9%A1%8C%E7%9B%AE-%E8%BC%B8%E5%85%A5%E4%B8%80%E5%80%8B5%E4%BD%8D%E6%95%B8%E7%9A%84%E6%95%B4%E6%95%B8-%E8%AB%8B%E5%8F%8D%E8%BD%89%E8%BC%B8%E5%87%BA-ex-12345%E8%AE%8A%E6%88%9054321-50621baec1e7)（2020-11-19）*
