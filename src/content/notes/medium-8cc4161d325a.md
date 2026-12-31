---
title: "[Java]OCP題庫－Operator運算子"
description: "題目－＞答案－＞個人解題方式－＞重點整理 【題目】 1. 7+6–54/3%(2+1)的結果為何? A. 13 B. 14 C. 15 D. 16 E. 17 2.程式碼如下，請問…"
topic: dev
status: evergreen
tags: []
updated: 2020-09-12
source: medium
---

題目－＞答案－＞個人解題方式－＞重點整理

【題目】

1. 7+6–5*4/3%(2+1)的結果為何?

A. 13

B. 14

C. 15

D. 16

E. 17

2.程式碼如下，請問最後結果為何?

01. int i=100;

02. String s=”10";

03. s+=i;

04. System.out.println(s);

A. 110

B. 10010

C. 10100

D. 11000

E. 編譯失敗

3.程式碼如下，請問最後結果為何?

01. boolean result;

02. int i=1;

03. result=1==2 && ++i>=2;

04. System.out.println(“result=”+result+”,i=”+i);

A. result=true , i=1

B. result=true , i=2

C. result=false , i=1

D. result=false , i=2

E. 編譯失敗

4. 程式碼如下，請問最後結果為何?

01. int x=1, y=1;

02. boolean b=++x>++y;

03. System.out.println(b);

A. true

B. false

C. 編譯失敗

5.程式碼如下，請問最後結果如何?

01. int x=1 , y=1;

02. boolean b=!(x>y)^!(x判斷1==2&&++i>=2是否正確

04. System.out.println(“result=”+result+”,i=”+i);

— — — — — — — — — — — — — — — —

先判斷左邊1==2，答案是False

右邊++i>=2，i=1+1>=2，答案是True

那這樣說，這題答案應為result=false , i=2

可是把這段程式碼放入程式碼編譯，結果卻為result=false , i=1

為什麼呢？

★當&&得到False/True後，就不會再往下執行

所以當&&判斷左邊為False的時候，右邊的++i>=2就直接不執行了

如果這題改為result=1==2 & ++i>=2;

就會輸出result=false , i=2

因為&是要算出所有的答案是True還是False才會跑出最終的答案

所以當我們要快速判斷答案時，使用&&比較有效率！

4.

01. int x=1, y=1; //宣告int x=1,y=1

02. boolean b=++x>++y; //宣告布林值b來判斷++x是否大於++y (如下)

03. System.out.println(b);

— — — — — — — — — — — — — — — —

- ++x>++y ↓
- x=1(x的初始值)+1
- y=1(y的初始值)+1
- 這時x=2,y=2
- 2>2是True還是False?
- 答案為False

- ++x為x=x+1
- 當++放前面時表示x=x+1要先做
- 所以++x>++y，x=x+1，y=y+1都要做完才判斷
- 但如果今天是x++>y++，則是先判斷完x,y才要執行x=x+1，y=y+1

5.

01. int x=1 , y=1; //宣告x=1,y=1

02. boolean b=!(x>y)^!(xy)^!(xy)=!(1>1)，原本為False，但因為!為非的意思，所以非False=True
- 右邊：!(x<y)=!(1<1)，原本為False，跟上面一樣，所以為True
- 左、右邊都是True，但因兩邊結果不相同才是True，兩邊結果相同為False，所以這題答案為False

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

*原文發布於 [Medium](https://medium.com/@boomengineer/java-ocp%E9%A1%8C%E5%BA%AB-operator%E9%81%8B%E7%AE%97%E5%AD%90-8cc4161d325a)（2020-09-12）*
