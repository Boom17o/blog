---
title: "[Java]解决Project facet Java version 11 is not supported.问题"
description: "📖問題：在eclipse的problems中看到 Project facet Java version 11 is not supported. 可以在下方Problems 或是…"
topic: dev
status: evergreen
tags: ["Java","Jdk","Eclipse"]
updated: 2022-10-30
source: medium
---

![](https://cdn-images-1.medium.com/max/800/0*PgEvPdpU-7czesrE)

📖問題：在eclipse的problems中看到

#### Project facet Java version 11 is not supported.

可以在下方Problems 或是 Error Log看到

(但因那是公司電腦，所以沒有截圖放上來，可以參考下圖位置)

![](https://cdn-images-1.medium.com/max/800/1*Eau3sYxyVrp3hhSG3kqdBQ.png)

📖問題原因

通常是因為eclipse中使用的jdk版本與電腦的jdk版本不同

所以在eclipse運行時會報錯=>不支持版本

📖解決方式

1. 查看本機電腦的Java版本(cmd=>Java -version)

![](https://cdn-images-1.medium.com/max/800/1*Y6xvsw5aGm7GCDHJO3x1mQ.png)

2.在專案(project)右鍵

>Properties

![](https://cdn-images-1.medium.com/max/800/1*Hx3U48RIVo9xutipiGwFfg.png)

>Project Facets

![](https://cdn-images-1.medium.com/max/800/1*XKOsMHY6jJN3EjogzDz5-g.png)

Java>Change Version>選擇本機電腦jdk版本>點apply

![](https://cdn-images-1.medium.com/max/800/1*57o2moTs_8O0zB2Zky3LVw.png)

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

*原文發布於 [Medium](https://medium.com/@boomengineer/java-%E8%A7%A3%E5%86%B3project-facet-java-version-11-is-not-supported-%E9%97%AE%E9%A2%98-bca7145e8f2a)（2022-10-30）*
