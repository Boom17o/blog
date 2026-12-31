---
title: "[Java]Constructors建構式(含多載化Overload概念)"
description: "建構式名稱與class檔名一樣 Constructors建構式語法(粗體字部分)： 假設檔名為order.class class order{ order(){ System.ou…"
topic: dev
status: evergreen
tags: []
updated: 2020-09-18
source: medium
---

- 建構式名稱與class檔名一樣
- Constructors建構式語法(粗體字部分)：

假設檔名為order.class

class order{

**order(){
 System.out.println(“已新增一筆訂單“);
 }**

}

- 如有設計建構式，在new的時候就要用

> class order{

> order(**String name**){
>  System.out.println(name+“已新增一筆訂單”);
>  }

> }

這句話的意思是，假設我們在建構式中粗體部分寫下String name，則表示如要使用這個建構子時，在new的時候也要輸入一個字串

> class add1{
>  public static void main(String[] args) {
>  **order o=new order("Jack");**
>  
>  } 
> }

- 在有建構式的class中，有全區變數、區域變數

> class order{
>  **String name;//全區變數 global variable**
>  int ram;
>  int lcd;
>  int sum;
>  order(**String name**){ //**區域變數 local variable**
>  System.out.println(name+”,已新增一筆訂單”);
>  }
>  void print(){
>  System.out.println(name);
>  }
> }

所以假設我們使用這個class檔印出name時

> class add1{
>  public static void main(String[] args) {
>  **order o=new order(“Jack”);**

> **o.print();**
>  
>  } 
> }

![](https://cdn-images-1.medium.com/max/800/1*z2psED6LjulCZIsB6wWERA.png)

全區變數的值卻為"null"

並沒有拿到區域變數接收到的"Jack"

所以說我們在建構子的時候

要把拿到的值丟給「全區變數」

> class order{
>  String name;//全區變數
>  int ram;
>  int lcd;
>  int sum;
>  order(String name){
> **this.name=name; //this.name的意思是「這個class中的全區變數name」，而後面的name是前面提到的區域變數，如果沒有特別做什麼的話，只會存在建構子中**
>  System.out.println(name+”,已新增一筆訂單”);
>  }
>  void print(){
>  System.out.println(name);
>  }
> }

> class add1{
>  public static void main(String[] args) {
>  **order o=new order(“Jack”);**

> **o.print();**
>  
>  } 
> }

![](https://cdn-images-1.medium.com/max/800/1*fPCvN23oo4PQ2xvyOhkFlg.png)

再執行一次後，全區變數就得到了「Jack」

- Overload多載化(多種狀況處理)

簡單來說，就是建構式可以打很多個，但是引數的變數必須不同

> class order{
>  String name;//全區變數
>  int ram;
>  int lcd;
>  int sum;
>  **order(){
>  System.out.println(“已新增一筆訂單”);
>  }
>  order(String name){//圖1
>  this.name=name;
>  System.out.println(name+”,已新增一筆訂單”);
>  }
>  order(String name,int ram){//圖2
>  System.out.println(name+”已新增一筆訂單,ram:”+ram+”個”);
>  }**
>  void print(){
>  System.out.println(name);
>  }
> }

在order這個class中，上面粗體的三個都是建構子，為了是因應不同狀況。

![圖1](https://cdn-images-1.medium.com/max/800/1*Do7-g4l2NXB54hI3Ix4pgw.png)

*圖1*

假設建構子為只需輸入姓名，則我們可想像使用者介面大概長這樣，那我們就會更了解我們在設計的程式要有什麼東西

![圖2](https://cdn-images-1.medium.com/max/800/1*vXSIE9AhCt_5aGg7PmV9Pg.png)

*圖2*

假設圖2為需要輸入姓名，購買個數的介面。

> class add1{
>  public static void main(String[] args) {
>  order o=new order(“Jack”);
>  order o2=new order(“Jack”,5);
>  o.print();
>  }
> }

![](https://cdn-images-1.medium.com/max/800/1*blv0_ge4bDqzwVLdGU--Qw.png)

那建構子就會根據不同的狀況執行不同的程式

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

*原文發布於 [Medium](https://medium.com/@boomengineer/java-constructors%E5%BB%BA%E6%A7%8B%E5%BC%8F-%E5%90%AB%E5%A4%9A%E8%BC%89%E5%8C%96overload%E6%A6%82%E5%BF%B5-aa6c21c432a2)（2020-09-18）*
