// HTMLからタイトルとボタンを取得
const title = document.getElementById("title");
const button = document.getElementById("changeButton");

// クリック時の処理
button.addEventListener("click", function() {

    if (title.textContent === "こんにちは！") {

        // 文字を変更
        title.textContent = "JavaScriptで変更しました！";

        // ボタンの文字も変更
        button.textContent = "元に戻す";

    } else {

        // 元の文字に戻す
        title.textContent = "こんにちは！";

        // ボタンの文字も戻す
        button.textContent = "クリックしてください";

    }

});