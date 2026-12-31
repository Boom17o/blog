---
title: "[Python]Numpy的log應用"
description: "－題目(Topic)： 1.正常的談話的聲壓為 20000 微巴斯卡，請問多少分貝? 2.30 分貝的聲壓會是 50 分貝的幾倍? numpy有log的運算式，由上圖來看，log1…"
topic: ai
status: evergreen
tags: ["Python","Programming","Programming Languages"]
updated: 2021-03-08
source: medium
---

![](https://cdn-images-1.medium.com/max/800/1*mByzP3xrifEzS-a16w3k9w.png)

*－題目(Topic)：*
*1.正常的談話的聲壓為 20000 微巴斯卡，請問多少分貝?*
*2.30 分貝的聲壓會是 50 分貝的幾倍?*

numpy有log的運算式，由上圖來看，log10的10為底數，(V1/V0)為對數，而這個(V1/V0)就是***微巴斯卡***

－程式碼(Code)：

```
import numpy as np

#1
print("第一題")
print(np.log(20000)/np.log(10))
#2
print("第二題")
print(50/30)
```

－結果(Console)：

```
第一題
4.30102999566398
第二題
1.6666666666666667
```

－步驟(Step)：

1.引入numpy這個套件，名稱叫np

```
import numpy as np
```

2.印出第一題答案

*#正常的談話的聲壓為 20000 微巴斯卡，請問多少分貝?*

log底數記得要放在後面

```
print("第一題")
print(np.log(20000)/np.log(10))
```

3.印出第二題答案

*#30 分貝的聲壓會是 50 分貝的幾倍?*

```
#2
print("第二題")
print(50/30)
```

這題我不太確定這樣寫是否有不正確的地方，如果有更好的寫法或想法，歡迎告訴我，謝謝 😄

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

*原文發布於 [Medium](https://medium.com/@boomengineer/python-numpy%E7%9A%84log%E6%87%89%E7%94%A8-eb3dee4e79e2)（2021-03-08）*
