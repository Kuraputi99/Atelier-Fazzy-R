var root = document.documentElement;

// テーマ切り替えボタン（ヘッダとメニューの両方）
document.querySelectorAll(".theme-switch").forEach(function (button) {
    button.addEventListener("click", function () {
        if (root.getAttribute("data-theme") === "dark") {
            root.removeAttribute("data-theme");
            localStorage.setItem("theme", "light");
        } else {
            root.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
        }
    });
});

// スマホ用メニューを開く・閉じる
document.querySelector(".menu-open").addEventListener("click", function () {
    root.classList.add("menu-is-open");
});
document.querySelector(".menu-close").addEventListener("click", function () {
    root.classList.remove("menu-is-open");
});