---
title: "[Java]OCP 題庫 －Database"
description: "[Java]OCP 題庫 －Database 題目－＞答案－＞個人解題方式－＞重點整理 【題目】 1.下列選項哪些可以編譯成功?(選擇2個) A.char xy=’yz’; B.S…"
topic: dev
status: evergreen
tags: []
updated: 2020-09-11
source: medium
---

[Java]OCP 題庫 －Database

題目－＞答案－＞個人解題方式－＞重點整理

【題目】

1.下列選項哪些可以編譯成功?(選擇2個)

A.char xy=’yz’;

B.String s2=”s2";

C.char a=’\’;

D.String s=”\”;

E.int i=1+0.1;

2.請選擇合法的敘述句。(選擇2個)

A. String #s1=”Hi!”;

B. int $money=1000;

C. double _tax=0.06;

D. double ~pi=3.14;

3.程式碼如下:

01 int i=1;

02 long I=1;

03 float f=1.0f;

04 double d=1.0;

05 sum=i+I+f+d;

請問sum應該定義成什麼資料類型?

A. byte

B. short

C. int

D. long

E. float

F. double

4.下列選項哪些可以編譯成功?(選擇3個)

A. int i=(int)(1+1.1f+1.1);

B. double d=(float)(1+1.1f+1.1);

C. long I=1+1.1f+1.1;

D. float f=(long)(1+1.1f+1.1);

E. int i=(int)1.1f+1.1;

5.選出合法的識別字(選擇4個 )

A. _$i

B. $_i

C. javac

D. 2i

E. i2

///////////////////////////////////

【答案】

1. BD
2. BC
3. F
4. ABD
5. ABCE

/////////////////////////////////

【個人解題方式】

A、char後面可以放的是字元，只能放單一一個字。

正確寫法應為：char xy=’y’;

C、char x=’\’; 是錯的

因為\可以讓單引號(')消除功能，正確寫法應為：char x=’\’’;

E、int i=1+0.1;

錯在0.1是浮點數，int後面只能存放整數。

正確寫法應改為：double i=1+0.1。

有的人會說，是不是也可以改成：int i=(int)(1+0.1);，其實是可以的，編譯可以過，不過Java講求保留資料完整性(因為多是為了資料庫而寫Java)，假如今天是銀行的帳戶強制轉為int 那這樣算出來的數字會差很多，所以我們使用第一種改寫方法會比較好唷！

2.

A、String #s1=”Hi!”;

錯在#不可以當變數名稱，應改為String s1=”Hi”;

#在Java中是有功能的字。

#的功能是可以用在資料格式中，類似在Excel中的功能(功能其實我不太確定，因為沒用過Q_Q，問老師之後得到這個答案，歡迎知道的人跟我說#的功能！)

D. double ~pi=3.14;

錯在~不可以當變數名稱，應改為double pi=3.14;

~在Java中有補數的功能

3.因為double所佔的記憶體涵蓋最大，所以在各種類型的數值加在一起之後，會自動以記憶體涵蓋最大的double當作資料類型

4.

C. long I=1+1.1f+1.1;

由於右邊是浮點數類型double，而long是整數，涵蓋的記憶體空間比double小，所以不能編譯成功，應改為double I=1+1.1f+1.1;

E. int i=(int)1.1f+1.1;

由於左邊是int，右邊是int+1.1(也就是double類型)，所以int裝不下double的數值，所以不能編譯成功，應改為double i=(int)1.1f+1.1;

5.

D. 2i

因為數字不能在變數名稱的第一個字

/////////////////////////////////

【重點整理】

－變數名稱

符號中只有$、_可以當變數名稱，其他在Java都有功能，所以無法當變數名稱

★數字不能在變數名稱的第一個字

－基本資料類型

![](https://cdn-images-1.medium.com/max/800/1*P53Wr9fq90lhbAMzpuJghA.png)

基本類型分為

1. 整數類型

2.浮點數類型

float通常以「1.1f」的方式呈現

double通常以「小數」的形式呈現

3.布林值

boolean值通常以「true/false」呈現

4.字元

例如：「a」

★編譯器看到小數會自動當作double類型

```
謝謝你的閱讀:)
如果你喜歡我的分享
歡迎底下留言或來信至boomengineerli@gmail.com 與我分享
期待與更多優秀的夥伴交流😄
```

```
------------------------------------------------
如果願意給我一些小小鼓勵，請給我1-10個拍手
如果覺得文章對你有點幫助，請給我11-20個拍手
如果想看更多程式的相關文章，請長按拍手按鈕(50個拍爆)讓我知道唷👏
```

```
最後，如希望持續追蹤我的最新文章，請不要忘記追蹤 Boom ⭐️ 程式自學之旅 謝謝~🙌
```

---

*原文發布於 [Medium](https://medium.com/@boomengineer/java-ocp-%E9%A1%8C%E5%BA%AB-database-59dd77a356cf)（2020-09-11）*
