---
title: "[Java]跨平台特性&如何執行Java?"
description: "首先，先提到Java跨平台的特性，我們先來看看人類如何溝通。 當我們說著不同語言的時候，聽不懂彼此再說什麼。 但當我們用同樣的語言的時候，就可以相互溝通。 而Java跨平台的概念就…"
topic: dev
status: evergreen
tags: []
updated: 2020-09-09
source: medium
---

首先，先提到Java跨平台的特性，我們先來看看人類如何溝通。

![](https://cdn-images-1.medium.com/max/800/1*Yi8i_USE8J8T63ZjCxmKyw.png)

當我們說著不同語言的時候，聽不懂彼此再說什麼。

![](https://cdn-images-1.medium.com/max/800/1*KypBo6vGnbl_bkzvse_yvw.png)

但當我們用同樣的語言的時候，就可以相互溝通。

而Java跨平台的概念就是來自於人類溝通的觀念，主要就是要先轉成一個共通的語言，這樣無論在哪一個平台可以看得懂，其他程式語言沒有跨平台的架構，編譯完即可直接執行的二進位元檔案。

－Java是透過什麼來讓跨平台實現呢？

![](https://cdn-images-1.medium.com/max/800/1*5vW0iOHxBeck7WZ1eCKhVg.png)

A： JRE(Java Runtime Environment)/Java執行環境，可以讓電腦執行Java應用程式。

所以當我們遇到電腦換了一台，卻不能執行Java程式的時候，可以看我之前寫的[[Java]使用cmd執行Java程式](https://medium.com/@social860415/java-%E4%BD%BF%E7%94%A8cmd%E5%9F%B7%E8%A1%8Cjava%E7%A8%8B%E5%BC%8F-3c419f89f536?source=your_stories_page---------------------------) 裡面有可以透過cmd(命令提示字元)測試是否有安裝JRE的方法，或者進入C:\Program Files 查看是否有Java資料夾、JRE

－如何執行Java？

1. 擁有JRE(Java Runtime Environment)
2. 寫出class檔

－靜態檔

－動態檔(內有main)，如下圖

![](https://cdn-images-1.medium.com/max/800/1*SuOP_jepHUyBF56sfioJTw.png)

－如果A.class檔可以執行，B.class檔不能執行，請問是為什麼呢？

A：沒有寫主要方法 public static void main(String[] args)

當我們寫Java的主要方法的時候，必須一字不漏的打出來，少一個[或者是多一個1都不能。

```
謝謝你的閱讀:)
如果你喜歡我的分享
歡迎底下留言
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

*原文發布於 [Medium](https://medium.com/@boomengineer/java-%E8%B7%A8%E5%B9%B3%E5%8F%B0%E7%89%B9%E6%80%A7-%E5%A6%82%E4%BD%95%E5%9F%B7%E8%A1%8Cjava-83300eab13a9)（2020-09-09）*
