---
title: "[eclipse]如何修改Tomcat的Server Locations"
description: "👊問題描述：Window Show View Servers 進到server頁籤，在這邊可以看到我們之前建立的服務器(如Tomcate、Weblogic、JBOSS)，雙擊想要…"
topic: dev
status: evergreen
tags: ["Java","Eclipse"]
updated: 2022-11-05
source: medium
---

![](https://cdn-images-1.medium.com/max/800/0*TsmT3fndNFzJmwUY)

👊問題描述：Window -> Show View -> Servers 進到server頁籤，在這邊可以看到我們之前建立的服務器(如Tomcate、Weblogic、JBOSS)，雙擊想要調整的Server

**此時發現Server Location顯示灰色、無法修改**

![](https://cdn-images-1.medium.com/max/800/1*6skJNmf88LFCW1eiruK6Bw.png)

👊解決方式

1.點選Add and remove，將server中配置(configured)的所有項目移除

![](https://cdn-images-1.medium.com/max/800/1*iOhrxSjLicmbAE2GLjWkdg.png)

2.右鍵想調整server location的server ＞ clean

![](https://cdn-images-1.medium.com/max/800/1*Dn6tF21gzerShorLyx8HkQ.png)

3、此時就會可以編輯server location

![](https://cdn-images-1.medium.com/max/800/1*dDrN83uZ936t3WPOcLQ-XQ.png)

4、最後記得Ctrl + s保存修改

```
謝謝你的閱讀:)
如果你喜歡我的分享
歡迎底下留言
期待與更多優秀的夥伴交流😄------------------------------------------------
如果願意給我一些小小鼓勵，請給我1-10個拍手
如果覺得文章對你有點幫助，請給我11-20個拍手
如果想看更多程式的相關文章，請長按拍手按鈕(50個拍爆)讓我知道唷👏最後，如希望持續追蹤我的最新文章，請不要忘記追蹤 Boom ⭐️ 程式自學之旅 謝謝~🙌
```

---

*原文發布於 [Medium](https://medium.com/@boomengineer/eclipse-%E5%A6%82%E4%BD%95%E4%BF%AE%E6%94%B9tomcat%E7%9A%84server-locations-b3db2673d183)（2022-11-05）*
