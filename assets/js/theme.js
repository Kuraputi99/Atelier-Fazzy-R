document.querySelector(".theme-switch").addEventListener("click", function () {
    var root = document.documentElement;

    if (root.getAttribute("data-theme") === "dark") {
        root.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
    } else {
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
    }
});

// 400px以上スクロールしたら、上に戻るボタンを表示する
var scrollButton = document.querySelector(".scroll-top");
window.addEventListener("scroll", function () {
    scrollButton.classList.toggle("is-show", window.scrollY > 530);
});