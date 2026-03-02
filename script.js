// =====================
// 画像の設定
// =====================

// 通常時の画像
const normalFrame = "dot-normal.png";

// ホバー時のアニメーション画像（目を瞑る）
const hoverFrames = [
  "dot-blink1.png",
  "dot-blink2.png",
  "dot-blink3.png",
];

// クリック時のアニメーション画像
const clickFrames = [
  "dot-click1.png",
  "dot-click2.png",
  "dot-click3.png",
];


// =====================
// RPのリスト
// =====================
const rps = [
  "RPのテキストA",
  "RPのテキストB",
  "RPのテキストC",
];


// =====================
// 要素の取得
// =====================
const dotImg = document.getElementById("dot-img");
const speechBubble = document.getElementById("speech-bubble");
const bubbleText = document.getElementById("bubble-text");
const diaryImages = document.querySelectorAll(".diary-img");
const modal = document.getElementById("modal");
const modalYes = document.getElementById("modal-yes");
const modalNo = document.getElementById("modal-no");


// =====================
// タイピングアニメーション関数
// =====================
function typeText(element, text, speed) {
  element.textContent = "";
  let index = 0;

  const timer = setInterval(function() {
    element.textContent += text[index];
    index++;

    if (index >= text.length) {
      clearInterval(timer);
    }
  }, speed);
}


// =====================
// フレームアニメーション関数
// =====================
function playAnimation(frames, interval, callback) {
  let index = 0;

  const timer = setInterval(function() {
    dotImg.src = frames[index];
    index++;

    if (index >= frames.length) {
      clearInterval(timer);
      if (callback) callback();
    }
  }, interval);
}


// =====================
// ホバーの処理（学生証）
// =====================
const details = document.querySelectorAll(".detail");

details.forEach(function(detail) {

  // ホバーしたとき
  detail.addEventListener("mouseenter", function() {
    const hoverText = detail.dataset.hover;

    let span = detail.querySelector(".hover-text");
    if (!span) {
      span = document.createElement("span");
      span.classList.add("hover-text");
      detail.appendChild(span);
    }

    typeText(span, hoverText, 50);
  });

  // ホバーが外れたとき
  detail.addEventListener("mouseleave", function() {
    const span = detail.querySelector(".hover-text");
    if (span) {
      span.textContent = "";
    }
  });

});


// =====================
// ホバーの処理（ドット立ち絵）
// =====================
dotImg.addEventListener("mouseenter", function() {
  playAnimation(hoverFrames, 80, function() {
    dotImg.src = normalFrame;
  });
});


// =====================
// クリックの処理（ドット立ち絵）
// =====================
dotImg.addEventListener("click", function() {

  playAnimation(clickFrames, 100, function() {
    dotImg.src = normalFrame;

    // ランダムにRPを選ぶ
    const randomIndex = Math.floor(Math.random() * rps.length);
    const selectedRp = rps[randomIndex];

    // 吹き出しを表示してタイピング開始
    speechBubble.classList.remove("hidden");
    bubbleText.textContent = "";
    typeText(bubbleText, selectedRp, 60);
  });

});


// =====================
// クリックの処理（日記）
// =====================
let currentUrl = "";

diaryImages.forEach(function(img) {
  img.addEventListener("click", function() {
    currentUrl = img.dataset.url;
    modal.classList.remove("hidden");
  });
});


// =====================
// モーダルの処理
// =====================

// 「はい」ボタン
modalYes.addEventListener("click", function() {
  window.open(currentUrl, "_blank");
  modal.classList.add("hidden");
});

// 「もどる」ボタン
modalNo.addEventListener("click", function() {
  modal.classList.add("hidden");
});