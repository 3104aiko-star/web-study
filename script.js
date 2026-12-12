const menuButton = document.querySelector("#menu-toggle");
const siteNav = document.querySelector(".site-nav");

// メニューボタンをクリックしたとき
menuButton.addEventListener("click", function () {

  // メニューの開閉を切り替える
  const isOpen = siteNav.classList.toggle("is-open");

  // 開閉状態をボタンに反映する
  menuButton.setAttribute("aria-expanded", isOpen);

  // ボタンの説明も変更する
  if (isOpen) {
    menuButton.setAttribute("aria-label", "メニューを閉じる");
  } else {
    menuButton.setAttribute("aria-label", "メニューを開く");
  }

});

// メニュー内のリンクをクリックしたとき
siteNav.addEventListener("click", function (event) {

  if (event.target.closest("a")) {
    siteNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "メニューを開く");
  }

});
menuButton.addEventListener("click", function (event) {
  console.log(event.target);
});

