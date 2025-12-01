// 在文檔加載完成後執行
document.addEventListener('DOMContentLoaded', (event) => {
    // 獲取所有的按鈕元素
    const buttons = document.querySelectorAll('.btn');

    // 為每個按鈕添加點擊事件監聽器
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault(); // 防止頁面跳轉

            // 彈出一個活潑的提示框
            alert(`太棒了 🎉！你即將開始學習「${this.parentElement.querySelector('h2').textContent}」！`);
        });
    });
});
