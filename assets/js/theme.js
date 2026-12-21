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

// 作品のタグ絞り込み（Worksページ）
var tagButtons = document.querySelectorAll(".tag-button");
var workCards = document.querySelectorAll(".work-card");

tagButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        var tag = button.dataset.tag;

        // 押したボタンだけを選択中にする
        tagButtons.forEach(function (other) {
            other.classList.remove("is-active");
        });
        button.classList.add("is-active");

        // タグが合うカードだけを表示する
        workCards.forEach(function (card) {
            var cardTags = card.dataset.tags.split(" ");
            if (tag === "all" || cardTags.includes(tag)) {
                card.classList.remove("is-hidden");
            } else {
                card.classList.add("is-hidden");
            }
        });
    });
});

// 文字のウェーブ（.text-wave の文字を1文字ずつ span で囲む）
document.querySelectorAll(".text-wave").forEach(function (wave) {
    var chars = Array.from(wave.textContent);   // 文字を1文字ずつの配列にする
    wave.textContent = "";

    for (var i = 0; i < chars.length; i++) {
        var span = document.createElement("span");
        span.textContent = chars[i];
        span.style.animationDelay = (i * 0.08) + "s";   // 1文字ごとに0.08秒ずらす
        wave.appendChild(span);
    }
});