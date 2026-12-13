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

// スマホ用メニューの開閉（押すたびに切り替え）
var menuButton = document.querySelector(".menu-toggle");
menuButton.addEventListener("click", function () {
    if (root.classList.contains("menu-is-open")) {
        root.classList.remove("menu-is-open");
        menuButton.textContent = "≡";
    } else {
        root.classList.add("menu-is-open");
        menuButton.textContent = "✕";
    }
});

var scrollButton = document.querySelector(".scroll-top");
window.addEventListener("scroll", function () {
    scrollButton.classList.toggle("is-show", window.scrollY > 400);
});