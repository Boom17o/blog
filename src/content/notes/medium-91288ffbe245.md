---
title: "[PL/SQL]Dynamic Performance Tables not accessible 問題解決方法"
description: "－問題 剛下載完PL/SQL後，每次登入查詢資料表都會出現 Dynamic Performance Tables not accessible的錯誤訊息 但查表還是查得出來，雖然不…"
topic: dev
status: evergreen
tags: ["Plsql","Database"]
updated: 2021-06-09
source: medium
---

**－問題**

剛下載完PL/SQL後，每次登入查詢資料表都會出現

**Dynamic Performance Tables not accessible**的錯誤訊息

但查表還是查得出來，雖然不會造成問題

但我就看了很煩，去查一下這個錯誤訊息怎麼解決

**－原因**

**預設為開啟Automatic Statistics功能，所以每次查表他都幫你統計，但出現了問題(因為把表查出來不需要統計什麼呀….)**

**－方法**

Tools->Preferences->Options

把Automatic Statistics的**勾去掉**再按下**儲存**即可解決

1. 不要打勾
2. 儲存 //很重要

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

*原文發布於 [Medium](https://medium.com/@boomengineer/pl-sql-dynamic-performance-tables-not-accessible-%E5%95%8F%E9%A1%8C%E8%A7%A3%E6%B1%BA%E6%96%B9%E6%B3%95-91288ffbe245)（2021-06-09）*
