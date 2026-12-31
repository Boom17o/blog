---
title: "[LeetCode]#Java 1768. Merge Strings Alternately"
description: "👊 程式語言 Program Langue : Java | 難度：Easy 👊 題目敘述： You are given two strings word1 and word2…"
topic: dev
status: evergreen
tags: ["Java","String","Leetcode"]
updated: 2025-04-14
source: medium
---

👊 程式語言 Program Langue : Java | 難度：Easy

👊 題目敘述：

You are given two strings `word1` and `word2`. Merge the strings by adding letters in alternating order, starting with `word1`. If a string is longer than the other, append the additional letters onto the end of the merged string.

Return *the merged string.*

😜中文翻譯：

給你兩個字串 word1 和 word2。請將這兩個字串交錯合併，從 word1 開始，依序交替加入字母。
如果其中一個字串比另一個字串長，請將多出來的字母接在合併後的字串尾端。

回傳合併String

**Example 1：**

```
Input: word1 = "abc", word2 = "pqr"
Output: "apbqcr"
Explanation: The merged string will be merged as so:
word1:  a   b   c
word2:    p   q   r
merged: a p b q c r
```

**Example 2：**

```
Input: word1 = "ab", word2 = "pqrs"
Output: "apbqrs"
Explanation: Notice that as word2 is longer, "rs" is appended to the end.
word1:  a   b 
word2:    p   q   r   s
merged: a p b q   r   s
```

**Example 3：**

```
Input: word1 = "abcd", word2 = "pq"
Output: "apbqcd"
Explanation: Notice that as word1 is longer, "cd" is appended to the end.
word1:  a   b   c   d
word2:    p   q 
merged: a p b q c   d
```

**Constraints(條件)：**

- `1 <= word1.length, word2.length <= 100 **長度介於1–100之間**`
- `word1` and `word2` consist of lowercase English letters. **word1和word2由小寫的英文字母組成**

可以觀察到的是word1的a後面接著word1的p

如果有剩餘的會補在後面

所以我們可以先列出

```
//儲存結果的字串
StringBuilder result = new StringBuilder();
//當i小於word1的長度時，加到result裡面；當j小於word2的長度時，加到result裡面

while(i<word1.length()&&j<word2.length())
{//用while是因為當i<word1長度與j<word2長度時，會繼續加到result
  result=charAt(i);
  result=charAt(j);
  i++;
  j++;
}
```

接著要想example2的狀況，有可能當i=word1長度，但j還是<word2長度

要繼續把word2後面的值放入

反之，example3的狀況也是在描述，當j=word2的長度，i還是<word1的長度

這時要繼續把word1後面的值放入

所以要寫這段

```
//如果word1還有剩
        while(i<word1.length())
        {
            result.append(word1.charAt(i));
            i++;
        }
        //如果word2還有剩
        while(j<word2.length())
        {
            result.append(word2.charAt(j));
            j++;
        }
```

🔥程式碼

```
class Solution {
    public String mergeAlternately(String word1, String word2) {
        StringBuilder result = new StringBuilder();
        int i = 0, j = 0;

        while(i<word1.length()&&j<word2.length())
        {
            result.append(word1.charAt(i));
            result.append(word2.charAt(j));
            i++;
            j++;
        }
        //如果word1還有剩
        while(i<word1.length())
        {
            result.append(word1.charAt(i));
            i++;
        }
        //如果word2還有剩
        while(j<word2.length())
        {
            result.append(word2.charAt(j));
            j++;
        }
        return result.toString();
    }
}
```

👊提交

![](https://cdn-images-1.medium.com/max/800/1*FDJKJWRVVo_xjpQ6XhRT-g.png)

```
謝謝你的閱讀:)
如果你喜歡我的分享
歡迎底下留言
期待與更多優秀的夥伴交流😄
------------------------------------------------
如果願意給我一些小小鼓勵，請給我1-10個拍手
如果覺得文章對你有點幫助，請給我11-20個拍手
如果想看更多程式的相關文章，請長按拍手按鈕(50個拍爆)讓我知道唷👏最後，如希望持續追蹤我的最新文章，請不要忘記追蹤 Boom ⭐️ 程式自學之旅 謝謝~🙌
```

---

*原文發布於 [Medium](https://medium.com/@boomengineer/leetcode-java-1768-merge-strings-alternately-97b3a51e94fd)（2025-04-14）*
