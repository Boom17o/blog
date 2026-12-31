---
title: "Git 入門筆記"
description: "從 status、add、commit、log 開始，到修改提交紀錄、.gitignore 寫法與追查程式碼作者。"
topic: dev
status: evergreen
tags: ["Git"]
source: hackmd
draft: true
---
1.建立新的專案資料夾 D:\java\git\test
![Git 入門筆記 圖 1](/notes/git-tutorial/001-GcofJcF.png)
2.執行指令
cd D:/java/git/test
git init
![Git 入門筆記 圖 2](/notes/git-tutorial/002-y2IuBFR.png)

### git status
無檔案
輸入git status查看狀態
![Git 入門筆記 圖 3](/notes/git-tutorial/003-rq9qPxH.png)
建立一個txt文字檔
![Git 入門筆記 圖 4](/notes/git-tutorial/004-yebCZli.png)
![Git 入門筆記 圖 5](/notes/git-tutorial/005-FlEhm6A.png)

### git add
![Git 入門筆記 圖 6](/notes/git-tutorial/006-jIQtXKY.png)
git status
![Git 入門筆記 圖 7](/notes/git-tutorial/007-bpEQ4Y6.png)

### git add *.txt

加入所有該副檔名

### git add.

加入目錄底下的所有檔案

### git commit
![Git 入門筆記 圖 8](/notes/git-tutorial/008-LXKsfRy.png)

:wq => 儲存離開

### git commit -m "message"

![Git 入門筆記 圖 9](/notes/git-tutorial/009-gFJwV9r.png)

![Git 入門筆記 圖 10](/notes/git-tutorial/010-vuymQZr.png)

### git log

![Git 入門筆記 圖 11](/notes/git-tutorial/011-Ryuh0Dt.png)
git log --oneline
![Git 入門筆記 圖 12](/notes/git-tutorial/012-22gotb6.png)
git log --graph
*代表一次commit
![Git 入門筆記 圖 13](/notes/git-tutorial/013-kzpnfoX.png)

### 指示修改上次提交的文字
```=git
git commit --amend -m "${new commit message}"
```
![Git 入門筆記 圖 14](/notes/git-tutorial/014-cFzBY0l.png)

### 補上漏掉修改上次的code
```=git
git add ${filename}
git commit --amend
(git commit -- no-edit) //不用加上註解
```

### 修改更早之前提交的code
```=git
git reset ${commitIdCode}

git reset ${branchName}^

git reset master~3
//rollback to 前3次

```

hard => rollback
較少用

### 如果誤將不需上傳的檔案(如設定檔)，怎麼辦?
1.將檔案放到桌布等其他folder底下
2.commit
3.將該檔案加入.gitignore,下次就不會上傳上去

### gitignore寫法

在.gitignore中，# 是一個特殊符號，表示注釋。為了確保Git正確識別 #DIFF/ 為要忽略的項目，我們需要在前面添加 \ 進行轉義。這樣Git就會將 # 視為一個普通字符而不是注釋。

```=git
\#DIFF/
```

### Who wrote these code?
```=git
git blame ${filename}
```
### delete branch

-d會跳提醒視窗
-D強制刪除

### checkout branch

-b 如果找不到 會自動建新的

### 新建一個

git bash
設定upstream

git remote add origin ${projectGitUrl}
git push -u origin master:master

其他人
git clone ${projectGitUrl}

### Deleting file in Git
- 你可以直接刪除檔案，然後再重複上面的提交流程，就可以移除掉該檔案了，或是...
```git=
git rm ${filename}
// ex. git rm 123.txt
```
- "**我其實不是真的想刪檔案，只是想要該檔案不再受git管控**"的方式
```git=
git rm --cache ${filename}
```

- "**我其實不是真的想刪檔案，只是想要該folder不再受git管控**"的方式
```git=
git rm -r --cache ${filefolder}
```

### 想要rollback回到另一個版本，遇到git did not exit cleanly (exit code 1)

因git還有暫存區的程式，執行tortoise遇到這個error message，使用git bash以下指令↓，仍無法git stash
```git=
git stash

git stash -a

git stash save -a

git list

```

![Uploading file..._o2e9rn3ms]()

1.在舊的版本新建一個分支
```git=
git checkout ${new_branch}
```
2.將舊的分支先commit
```git=
git add .
git commit -m "${message}"
```
3.checkout到新分支
```git=
git checkout ${new_branch}
```

### 資料夾不受版控
```git=
rm -rf .git
```

### setting up the git server

```cmd=
$ cd /srv/git
$ mkdir project.git
$ cd project.git
$ git init --bare
Initialized empty Git repository in /srv/git/project.git/
```

https://git-scm.com/book/en/v2/Git-on-the-Server-Setting-Up-the-Server
