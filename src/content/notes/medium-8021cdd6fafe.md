---
title: "[Python]MLP applications"
description: "這次使用Backpropagation Algorithm 訓練⽅法的MLP，分類對應的資料集 🔥環境：Colab 🔥資料集 資料集都來自於Kaggle： Iris：包含三朵鳶…"
topic: ai
status: evergreen
tags: ["Python","Mlp","Neural Networks","Neural Network Algorithm"]
updated: 2025-03-25
source: medium
---

這次使用Backpropagation Algorithm 訓練⽅法的MLP，分類對應的資料集

🔥環境：Colab

🔥資料集

資料集都來自於Kaggle：

[Iris](https://www.kaggle.com/datasets/uciml/iris)：包含三朵鳶尾花，每種有50個樣本以及每種花的一些特性

[Breast](https://www.kaggle.com/datasets/uciml/breast-cancer-wisconsin-data)：乳癌資料集

[wine](https://www.kaggle.com/code/krithika1789/red-wine-data-analysis-descriptive-predictive)：紅酒資料集

下載完資料集就會有它的每個特徵(feature)

🔥程式碼：顯示資料集

```
import numpy as np
import sqlite3
import csv
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

#如果跳出No such file or directory 記得跑這兩句取得授權
#from google.colab import drive
#drive.mount('/content/drive')

# 建立 SQLite 資料庫和資料表
conn = sqlite3.connect(':memory:')
c = conn.cursor()
c.execute('CREATE TABLE iris (Id INTEGER, SepalLengthCm REAL, SepalWidthCm REAL, PetalLengthCm REAL, PetalWidthCm REAL, Species TEXT)')

path = '/content/drive/My Drive/Colab Notebooks/Iris.csv'
with open(path, 'r') as csvfile:
    next(csvfile)  # 跳過表頭
    for row in csv.reader(csvfile):
        c.execute('INSERT INTO iris VALUES (?, ?, ?, ?, ?, ?)', row)

conn.commit()

# 查詢數據
c.execute('SELECT * FROM iris')
data = c.fetchall()

# 查詢前 5 筆資料
c.execute('SELECT * FROM iris LIMIT 5')
rows = c.fetchall()

# 顯示前 5 筆資料
for row in rows:
    print(row)

# 關閉資料庫連接
conn.close()
```

先展現第一段程式，註解基本上都有寫程式碼的功能

要特別注意的是我這邊是用連接google drive的方式讀取檔案

前面的/content/drive/My Drive/路徑都會是一樣的

所以要注意**我的雲端硬碟**裡 Colab Notebooks/Iris.csv

**Colab Notebooks目錄底下要放Iris.csv**

也就是剛剛提供的Kaggle資料集

或是你想要開在其他資料夾也可以

```
path = ‘/content/drive/My Drive/Colab Notebooks/Iris.csv’
```

但如果要讓Colab可以讀取我們的雲端硬碟，要先執行以下這段，並同意存取，才可以讓Colab讀取雲端硬碟

這句只需執行一次就好，之後跑程式就可以註解掉了，所以我前面的程式碼才會用#註解掉

```
from google.colab import drive
drive.mount('/content/drive')
```

🔥成果：顯示資料集

我剛剛的程式碼是要印出前5筆資料，這邊他就會印出前5筆資料在下方

![](https://cdn-images-1.medium.com/max/800/1*IusLvTE-lCzjI2aAgvY9PA.png)

---

🔥程式碼：畫圖查看資料分佈

```
# 特徵與顏色定義
x_features = [0, 2, 0, 1]  # 將特徵索引替代字符串名稱
y_features = [1, 3, 2, 3]  # 同上
colors = {'Iris-setosa': 'red', 'Iris-versicolor': 'green', 'Iris-virginica': 'blue'}

# 畫散佈圖
# 建立2列x2欄的子圖，共有4組
fig, axs = plt.subplots(2, 2, figsize=(10, 10))
fig.suptitle('Iris Dataset Feature Relationships', fontsize=16)
# 依序取出我們想要畫的每一組特徵配對 (x_index, y_index)，準備畫出對應的散佈圖
for i, (x_index, y_index) in enumerate(zip(x_features, y_features)):
    row, col = divmod(i, 2)
    ax = axs[row, col]
    # 對每一個 species（類別）繪製其在該特徵對上的散佈圖
    for species, color in colors.items():
        # 根據類別篩選數據
        subset = [row for row in data if row[-1] == species]  # 'Species' 是最後一項
        x_vals = [float(row[x_index]) for row in subset]
        y_vals = [float(row[y_index]) for row in subset]
        # 用指定顏色（color）填色，並加上黑色邊框讓點更清晰
        ax.scatter(x_vals, y_vals, label=species, color=color, edgecolor='black')
    #設定各個標題名稱
    ax.set_xlabel(f'Feature {x_index}')
    ax.set_ylabel(f'Feature {y_index}')
    ax.set_title(f'Feature {x_index} vs Feature {y_index}')

# 加入圖例
handles, labels = axs[1, 1].get_legend_handles_labels()
fig.legend(handles, labels, loc='upper right')

plt.tight_layout(rect=[0, 0, 1, 0.96])  # 調整子圖布局，讓標題不重疊
plt.show()
```

🔥成果：畫圖查看資料分佈

![](https://cdn-images-1.medium.com/max/800/1*9cINI9dIj-anS46kO0vLng.png)

![](https://cdn-images-1.medium.com/max/800/1*UKnYkCgjQXUKAr6GujPHIQ.png)

根據特徵分布圖，可以看到

Feature 2 （PetalLengthCm ）和 Feature 3（PetalWidthCm） 比 較好將三種類別 區 分開 來 ，尤其是 針 對 Iris setosa 這個類別的分類 。

這表示這兩個特徵之間的資料分布差異度 比 較大，有助於模型更精確地識別出每個類別。相比於 其他組合的 的分布可以有更明確的分類讓這兩個特徵更適合作為分類的基礎。

![](https://cdn-images-1.medium.com/max/800/1*jfoXeaCHtVgNKYWNm7Pypg.png)

剛剛那段程式碼在做的事情就是把Id右邊四個欄位的特徵（feature）比較看看誰更能把這三個物種區分出來，從散佈圖中資料不同顏色比較分開的就是可以更容易區分的特徵

🔥程式碼：實作MLP

```
# 定義 MLP 模型
class SimpleMLP:
    def __init__(self, input_size, hidden_sizes, output_size, learning_rate=0.2, max_iter=5000, weight_scale=1.0):
        self.learning_rate = learning_rate
        self.max_iter = max_iter
        self.hidden_sizes = hidden_sizes

        # 初始化權重和偏置
        self.weights = []
        self.biases = []
        layer_sizes = [input_size] + hidden_sizes + [output_size]

        for i in range(len(layer_sizes) - 1):
            self.weights.append(np.random.randn(layer_sizes[i], layer_sizes[i + 1]) * weight_scale)
            self.biases.append(np.zeros((1, layer_sizes[i + 1])))

    def sigmoid(self, x):
        return 1 / (1 + np.exp(-x))

    def sigmoid_derivative(self, x):
        return x * (1 - x)

    def forward(self, X):
        self.layer_outputs = [X]
        for W, b in zip(self.weights, self.biases):
            X = self.sigmoid(np.dot(X, W) + b)
            self.layer_outputs.append(X)
        return X

    def backward(self, y, output):
        y = y.reshape(-1, 1)
        deltas = [output - y]

        # Backpropagate the errors
        for i in reversed(range(len(self.weights) - 1)):
            deltas.append(np.dot(deltas[-1], self.weights[i + 1].T) * self.sigmoid_derivative(self.layer_outputs[i + 1]))
        deltas.reverse()

        # 更新權重和偏置
        m = y.shape[0]
        for i in range(len(self.weights)):
            dW = np.dot(self.layer_outputs[i].T, deltas[i]) / m
            db = np.sum(deltas[i], axis=0, keepdims=True) / m
            self.weights[i] -= self.learning_rate * dW
            self.biases[i] -= self.learning_rate * db

    def train(self, X_train, y_train):
        self.train_loss = []
        for i in range(self.max_iter):
            output_train = self.forward(X_train)
            self.backward(y_train, output_train)
            loss = np.mean((y_train - output_train.flatten()) ** 2)
            self.train_loss.append(loss)

    def predict(self, X):
        output = self.forward(X)
        return (output > 0.5).astype(int)

    def calculate_accuracy(self, predictions, labels):
        correct_predictions = np.sum(predictions.flatten() == labels)
        total_predictions = len(labels)
        return (correct_predictions / total_predictions) * 100

# 資料集讀取函數
def load_and_prepare_data(file_path, target_column, target_positive_value):
    with open(file_path, 'r') as csvfile:
        reader = csv.reader(csvfile)
        headers = next(reader)
        data = list(reader)

    target_index = headers.index(target_column)
    X = []
    y = []
    for row in data:
        X.append([float(value) for i, value in enumerate(row) if i != target_index])
        y.append(1 if row[target_index] == target_positive_value else 0)

    X = np.array(X)
    y = np.array(y)
    return X, y

# 訓練並評估模型
def train_and_evaluate(file_path, target_column, target_positive_value, hidden_sizes_list):
    X, y = load_and_prepare_data(file_path, target_column, target_positive_value)

    # 分割資料集為訓練集和測試集
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # 標準化輸入數據
    scaler = StandardScaler()
    X_train = scaler.fit_transform(X_train)
    X_test = scaler.transform(X_test)

    # 訓練和評估不同隱藏層神經元數量的模型
    for hidden_sizes in hidden_sizes_list:
        print(f"Training with hidden layer sizes: {hidden_sizes}...")
        mlp = SimpleMLP(input_size=X_train.shape[1], hidden_sizes=hidden_sizes, output_size=1, learning_rate=0.2, max_iter=5000)
        mlp.train(X_train, y_train)

        # 預測並計算準確率
        train_predictions = mlp.predict(X_train).flatten()
        test_predictions = mlp.predict(X_test).flatten()
        final_train_accuracy = mlp.calculate_accuracy(train_predictions, y_train)
        final_test_accuracy = mlp.calculate_accuracy(test_predictions, y_test)

        # 繪製收斂曲線、overfitting曲線、error曲線
        iterations = range(mlp.max_iter)
        plt.figure(figsize=(12, 4))

        # 收斂曲線
        plt.subplot(1, 3, 1)
        plt.plot(iterations, mlp.train_loss, label='Train Loss')
        plt.xlabel('Iteration')
        plt.ylabel('Loss')
        plt.title(f'Loss Convergence Curve (Hidden neurons: {hidden_sizes})')
        plt.legend()

        # Overfitting 曲線
        train_acc_curve = [mlp.calculate_accuracy(mlp.predict(X_train).flatten(), y_train) for _ in iterations]
        test_acc_curve = [mlp.calculate_accuracy(mlp.predict(X_test).flatten(), y_test) for _ in iterations]
        plt.subplot(1, 3, 2)
        plt.plot(iterations, train_acc_curve, label='Train Accuracy', color='blue')
        plt.plot(iterations, test_acc_curve, label='Test Accuracy', color='orange')
        plt.xlabel('Iteration')
        plt.ylabel('Accuracy (%)')
        plt.title(f'Overfitting Curve (Hidden neurons: {hidden_sizes})')
        plt.legend()

        # Error 曲線
        train_error_curve = [100 - acc for acc in train_acc_curve]
        test_error_curve = [100 - acc for acc in test_acc_curve]
        plt.subplot(1, 3, 3)
        plt.plot(iterations, train_error_curve, label='Train Error', color='blue')
        plt.plot(iterations, test_error_curve, label='Test Error', color='orange')
        plt.xlabel('Iteration')
        plt.ylabel('Error (%)')
        plt.title(f'Error Curve (Hidden neurons: {hidden_sizes})')
        plt.legend()

        plt.tight_layout()
        plt.show()

        print(f"Final Train Accuracy with hidden layer sizes {hidden_sizes}: {final_train_accuracy:.2f}%")
        print(f"Final Test Accuracy with hidden layer sizes {hidden_sizes}: {final_test_accuracy:.2f}%")

# 定義資料集和對應的目標變數
datasets = [
    ("breast.csv", "diagnosis", "M"),
    ("Iris.csv", "Species", "Iris-virginica"),
    ("winequality-red.csv", "quality", "6")
]

# 定義不同的隱藏層結構
hidden_sizes_list = [[2], [5], [10], [20]]

# 對每個資料集進行訓練和評估
for file_path, target_column, target_positive_value in datasets:
    print(f"Evaluating dataset: {file_path}")
    train_and_evaluate(file_path, target_column, target_positive_value, hidden_sizes_list)
    print("\n")
```

程式碼在做的事情就是讀取三個資料集並實作MLP語法，且在預測後計算準確率，畫出收斂曲線、Overfitting曲線、Error曲線，並把神經元設定在2、5、10、20讓他們跑跑看

這邊要注意的是我是把資料集直接上傳到Colab，只要工作階段停止，上傳的csv檔案都會不見，需要重傳才能跑這段程式碼，讀取三個資料集

![](https://cdn-images-1.medium.com/max/800/1*lW8rq6R97SWL-B9Ac2fC3w.png)

🔥成果：實作MLP

☀️Iris資料集

神經元數量[2]執行結果，準確率 100%

![](https://cdn-images-1.medium.com/max/800/1*cpz61uxm9DjiRsTD-n2RZQ.png)

神經元數量[5]執行結果，準確率 100%

![](https://cdn-images-1.medium.com/max/800/1*3ZeQShVe7tivij9_23YnIg.png)

神經元數量[10]執行結果，準確率 100%

![](https://cdn-images-1.medium.com/max/800/1*rK3dmWoTE0ShCK9kBtqbog.png)

神經元數量[20]執行結果，準確率 100%

![](https://cdn-images-1.medium.com/max/800/1*uD3auxWNBUFt5oP9FjuUJQ.png)

☀️Breast資料集

神經元數量[2]
訓練準確率：98.90%
測試準確率：97.37%

![](https://cdn-images-1.medium.com/max/800/1*ivxPtlVqamiBir_oaIU0pQ.png)

神經元數量[5]
訓練準確率：99.34%
測試準確率：97.37%

![](https://cdn-images-1.medium.com/max/800/1*5ry8x3k0q590JD5PlwhcbQ.png)

神經元數量[10]
訓練準確率：99.56%
測試準確率：97.37%

![](https://cdn-images-1.medium.com/max/800/1*36NqM6dG09zMwXBi2GSKGQ.png)

神經元數量[20]
訓練準確率：99.78%
測試準確率：97.37%

![](https://cdn-images-1.medium.com/max/800/1*lilU8RytB2riAYzL9iowWw.png)

☀️wine資料集

神經元數量[2]
訓練準確率：64.66%
測試準確率：61.56%

![](https://cdn-images-1.medium.com/max/800/1*3GqjuaQqUy6O8XBFO_nG6A.png)

神經元數量[5]
訓練準確率：69.90%
測試準確率：64.69%

![](https://cdn-images-1.medium.com/max/800/1*6QtNeuARqihfbdQD0yripA.png)

神經元數量[10]
訓練準確率：71.54%
測試準確率：64.69%

![](https://cdn-images-1.medium.com/max/800/1*jS8Oq5QMyswQRrHNbZMt7g.png)

神經元數量[20]
訓練準確率：74.82%
測試準確率：63.12%

---

成果說明：

☀️Iris

根據特徵分布圖，可以看到 Feature 2（PetalLengthCm）和 Feature 3（PetalWidthCm）比較好將三種類別區分開來，尤其是針對 Iris-setosa 這個類別的分類。這表示這兩個特徵之間的資料分布差異度比較大，有助於模型更精確地識別出每個類別。相比於其他組合的的分布可以有更明確的分類，讓這兩個特徵更適合作為分類的基礎。

另外，模型在這三種不同隱藏層神經元數的設定下都能完全準確地分類資料，表示對於 Iris 資料集而言，模型的複雜度不會影響最終的準確性。以及要注意訓練跟測試的準確率都是100%。

· 損失收斂曲線：

可以注意到無論隱藏層神經元是2、5、10、20，損失收斂曲線都在訓練初期快速下降，看起來在第1000次以後就趨於穩定，表示模型能有效學習。

· Overfitting曲線

訓練準確率（Train Accuracy）和測試準確率（Test Accuracy）都穩定在 100%，表示可能資料太簡單，有過度擬合的問題。

· Error曲線

不論隱藏層中有多少神經元，模型都達到相同的 0% 錯誤率。

☀️Breast

在增加隱藏層神經元到 2、5、10、 20的時候，可以發現模型的訓練準確率都有所提升，但測試準確率卻保持穩定，顯示模型的複雜度增加並未顯著改善對測試資料的表現。

· 損失收斂曲線：

無論隱藏層神經元是2、5、10、20，跟Iris資料集一樣，損失收斂曲線都在訓練初期快速下降，看起來在第1000次以後就趨於穩定，損失值接近於0。也發現到增加隱藏層神經元數量好像對損失收斂過程的影響不大，因為各組結果的損失收斂趨勢相似。

· Overfitting曲線

不管隱藏層神經元數量為 2、5、10 還是 20，訓練準確率（Train Accuracy）都達到了接近 99.78% 到 99.96%，表示模型能夠很好地學習訓練集。

· Error曲線

測試錯誤率（Test Error）則保持穩定於 1% 以內，表示模型在測試資料上仍存在一些錯誤，但結果相對穩定。

☀️wine

在增加隱藏層神經元到 2、5、10、 20的時候，可以發現模型的訓練準確率都有所提升，但測試準確率卻於5、10時上升，20時忽然降了一點，這可能是過度擬合所造成。

· 損失收斂曲線：

每一個神經元最高的點都不太一樣，都約從0.3、0.4降至0.2左右，另外隱藏神經元數量為20時，最大值反而接近0.6，迅速下降至0.2至0.3之間，表示神經元數量較大時，要更加關注過度擬合的狀況。

· Overfitting曲線

訓練準確率隨著隱藏層神經元數量的增加而有向上提升的趨勢，但測試準確率原本也都是跟著上升，反而到20時有下降的狀況。

· Error曲線

在隱藏神經元數量為 20 時，錯誤率曲線顯示訓練錯誤略低，但測試錯誤稍高，這進一步表明過擬合的可能性。

心得：

這次的這三個資料集數量是從150筆、569筆，1599筆資料，這樣可以讓我們透過這段程式去看出資料量小到大的各個曲線分布，以及神經元多寡對他們的影響。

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

*原文發布於 [Medium](https://medium.com/@boomengineer/python-mlp-applications-8021cdd6fafe)（2025-03-25）*
