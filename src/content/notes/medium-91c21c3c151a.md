---
title: "[MySQL]Windows電腦下載安裝並啟動資料庫服務之踩坑記錄"
description: "[MySQL]Windows電腦下載安裝並啟動資料庫服務 1. 進入MySQL網站 https://www.mysql.com/downloads/ 點選Downloads 點選 …"
topic: dev
status: evergreen
tags: ["MySQL"]
updated: 2022-09-17
source: medium
---

[MySQL]Windows電腦下載安裝並啟動資料庫服務

1. 進入MySQL網站 [https://www.mysql.com/downloads/](https://www.mysql.com/downloads/) > 點選Downloads >點選 MySQL Community (GPL) Downloads

![](https://cdn-images-1.medium.com/max/800/1*zXAbHK50YTuTARMsBe5R6g.png)

2.點選MySQL Community Server 進入到頁面，選擇「Windows(x86, 64-bit), ZIP Archive」

![](https://cdn-images-1.medium.com/max/800/1*b0BJvYNMBwnW2fRdV_dz0w.png)

如果詢問是否要註冊or登入，點選下方「No thanks, just start my download」進行下載

![](https://cdn-images-1.medium.com/max/800/1*s2tI5qsI4khTYjhbC7Sxow.png)

3.下載完成解壓縮到資料夾中，🌞一定要在想安裝的地方解壓縮，才會對應到該配置

4.設置my.ini

使用記事本、Notepad++，寫文件檔案，命名為「my.ini」，程式碼內容如下

```
[mysqld]
# 設置3306端口
port=3306
# 設置mysql的安裝目錄
basedir=D:\java\mysql-8.0.30-winx64
# 設置mysql數據庫的數據的存放目錄
datadir=D:\java\mysql-8.0.30-winx64\data
# 允許最大連接數
max_connections=200
# 允許連接失败的次數。以防止有人從主机試圖攻擊數據庫系统
max_connect_errors=10
# 服務端使用的字符集設定為UTF8
character-set-server=utf8
# 創建新表時將使用的預設存儲引擎
default-storage-engine=INNODB
# 預設使用“mysql_native_password”插件認證
default_authentication_plugin=mysql_native_password
[mysql]
# 設置mysql客户端默認字符集
default-character-set=utf8
[client]
# 設置mysql客户端連接服務端時默認使用的端口
port=3306
default-character-set=utf8
```

![](https://cdn-images-1.medium.com/max/800/1*YPBUvj6pdOU2B_zRR0dm8w.png)

5.啟動SQL

設定好之後，進到命令提示字元輸入以下設定

cd /d D:\java\mysql-8.0.30-winx64\bin 👉 前往MySQL執行檔資料來

.\mysqld.exe -install 👉 安裝MySQL應用

.\mysqld.exe –initialize-insecure 👉以忽略安全性方式初始化資料庫，此時會建立root帳號

net start MySQL 👉啟動MySQL應用服務

#### 此時出現一個問題net helpmsg 3534

![](https://cdn-images-1.medium.com/max/800/1*1a0Vi8RvUo0OqFWce0EAag.png)

💡 解決方式

1. 刪除data資料夾中的檔案
2. 執行mysqld --initialize --console，**藍色區塊是密碼，請記好，**待會登入時會用到

![](https://cdn-images-1.medium.com/max/800/1*9QCn9lOxa5igL586cPGwCw.png)

3.資料夾有大約21筆檔案就對了

6.啟動mysql，並設置密碼

一樣使用系統管理員開啟CMD，並執行以下命令

mysql -u root -p

輸入密碼請用『**手打**』的，不可以用複製的

登入後可以用以下命令去改密碼，輸入成功會跳出 Query OK

```
ALTER USER USER() IDENTIFIED BY '1234';
```

![](https://cdn-images-1.medium.com/max/800/1*U032gzCxC7bdatlSsVqXiQ.png)

可以正常啟動就OK了

write by Boom / 2022.09.17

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

*原文發布於 [Medium](https://medium.com/@boomengineer/mysql-windows%E9%9B%BB%E8%85%A6%E4%B8%8B%E8%BC%89%E5%AE%89%E8%A3%9D%E4%B8%A6%E5%95%9F%E5%8B%95%E8%B3%87%E6%96%99%E5%BA%AB%E6%9C%8D%E5%8B%99%E4%B9%8B%E8%B8%A9%E5%9D%91%E8%A8%98%E9%8C%84-91c21c3c151a)（2022-09-17）*
