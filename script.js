const buttons = document.querySelectorAll(".buy-btn");

// 1. 점(.) 확인 2. "click" 따옴표 확인
buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        alert("상품을 구매하셨습니다!");
    });    
});