---
title: "[Java]OCP題庫－If&Loop迴圈"
description: "題目－＞答案－＞個人解題方式－＞重點整理 【題目】 1.程式碼如下,請問最後結果如何? 01. class Test{ 02. public static void main(St…"
topic: dev
status: evergreen
tags: []
updated: 2020-09-14
source: medium
---

題目－＞答案－＞個人解題方式－＞重點整理

【題目】

1.程式碼如下,請問最後結果如何?

01. class Test{

02. public static void main(String args[]){

03. int x=2;

04. int y=1;

05. if((x==1)&&(y==2))

06. System.out.print(“x=1,”);

07. System.out.print(“y=2, “);

08. if((x+y)==3)

09. System.out.print(“x+y=3”);

10. }

11. }

A. x=1 , y=2 , x+y=3

B. y=2 , x+y=3

C. x=1 , y=2

D. x+y=3

E. 編譯失敗

2.程式碼如下，請問最後結果為何?

01. int x=0;

02. int y=0;

03. do{

04. y++;

05. ++x;

06. }while(xj)^((k*2)==i))

07. System.out.println(1);

08. if((j+1)!=i^((k*2)==j))

09. System.out.println(2);

10. }

11. }

A. 1

B. 2

C. 12

D. 沒有任何輸出

E. 執行失敗

F. 編譯失敗

5.程式碼如下，請問最後結果為何?

01. class Test{

02. public static void main(String args[]){

03. String str=””;

04. z:

05. for(int x=0;x❤;x++){

06. for(int y=0;yj)^((k*2)==i))//如果i>j XOR(兩者結果為一個True，一個False) k*==i。

左邊：2000>1999，TRUE

右邊：1000*2==2000，TRUE

結果：if條件不成立

07. System.out.println(1);//上面if條件成立的話，執行這行

08. if((j+1)!=i^((k*2)==j))//如果(j+1)!=i XOR ((k*2)==j)

左邊：(j+1)!=i，(1999+1)不等於2000，False

右邊：(k*2)==j，1000*2等於1999，False

結果：if條件不成立

09. System.out.println(2);//上面if條件成立的話，執行這行

10. }

11. }

由於兩個if條件均不成立，沒有任何輸出。

5.

01. class Test{

02. public static void main(String args[]){

03. String str=””;//宣告String str="";

04. z://z標籤，

05. for(int x=0;x<3;x++){

06. for(int y=0;y<2;y++){

07. if(x==1) break; //當x=1的時候，跳出這個小迴圈for(int y=0;y<2;y++)

08. if(x==2) break z;//當x=2的時候，跳出z這個大迴圈for(int x=0;x<3;x++)

09. str=str+x+y;//str=00,str=0001

10. }

11. }

12. System.out.println(str);

13. }

14. }

///////////////////////////////////

【重點整理】

01 int x=1,count=0;

02 If(x==1){ //如果x=1，印出「hi」，如果有用{}標註的地方都會做

03 System.out.println(“hi”);

04 count=count+x;}

01 int x=1,count=0;

02 If(x==1) //如果沒有用{}標註的話，if條件成立會做03行－印出「hi」，不成立則都不會做

03 System.out.println(“hi”);

04 count=count+x;//不管if條件有沒有成立，都會做這一行程式碼

2.

z:(標籤)，幫迴圈命名，方便後面程式碼知道要跳出或是跳到哪裡。

★標籤必須放在迴圈的前面，不然會不知道幫誰標籤

3.

^ =XOR (當左右兩邊結果一邊為TRUE，一邊為FALSE，則結果為TRUE)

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

*原文發布於 [Medium](https://medium.com/@boomengineer/java-ocp%E9%A1%8C%E5%BA%AB-if-loop%E8%BF%B4%E5%9C%88-98ea0b9b9fb5)（2020-09-14）*
