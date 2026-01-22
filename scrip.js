const buttons = document.querySelectorAll(".buy-btn");

console,log(buttons); 

buttons.forEach((btn) => {
    btn.addEventListener("click, () => {
        alert("상품을 구매하셨습니다!");
    });    
});