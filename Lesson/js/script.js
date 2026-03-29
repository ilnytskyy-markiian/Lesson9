// const btn1 = document.querySelector("#btn1");
// const btn2 = document.querySelector("#btn2");
// const btn3 = document.querySelector("#btn3");
// const btn4 = document.querySelector("#btn4");
// const btn5 = document.querySelector("#btn5");
// const btn6 = document.querySelector("#btn6");

// btn1.addEventListener("click", () => console.log("click"));
// btn2.addEventListener("contextmenu", () => console.log("contextmenu"));
// btn3.addEventListener("mouseout", () => console.log("mouseout"));   
// btn4.addEventListener("mousedown", () => console.log("mousedown"));
// btn5.addEventListener("mousemove", () => console.log("mousemove"));
// btn6.addEventListener("keydown", () => console.log("keydown"));

// const btnAdd = document.querySelector("#add");
// const btnRemove = document.querySelector("#remove");
// const btnClick = document.querySelector("#click");

// const handleClick = () => {
//     console.log("Hello");
// }

// btnAdd.addEventListener("click", () => {
//     btnClick.addEventListener("click", handleClick);
// });

// btnRemove.addEventListener("click", () => {
//     btnClick.removeEventListener("click", handleClick);
// });

// const btnClick = document.querySelector("#click");

// const infoClick = (eventHandler) => {
//     console.log("event", eventHandler.target);
// };

// btnClick.addEventListener("click", infoClick);

// const form = document.querySelector(".form");

// const loginInput = form.querySelector('input[type="text"]');
// const passwordInput = form.querySelector('input[type="password"]');

// form.addEventListener("submit", handleSubmit);

// function handleSubmit(event) {
//     console.log(loginInput.parentElement);
//     console.log(passwordInput.parentElement);

//     event.preventDefault();

//     const login = loginInput;
//     const password = passwordInput;
    
//     console.log("Логін:", login.value, "Пароль:", password.value);

//     form.reset();
// }

// const parent = document.querySelector("#parent");
// const child = parent.querySelector("#child");
// const item = child.querySelector("#item");

// parent.addEventListener("click", () => console.log("Click parent"));
// child.addEventListener("click", () => console.log("Click child"));
// item.addEventListener("click", () => console.log("Click item"));

// const handleClick = (eventHandler) => {
//     console.log("event:", eventHandler.target);
    
// };

// parent.addEventListener("click", handleClick);

// const itemClick = (eventHandler) => {
//     console.log("itemClick stop");
//     eventHandler.stopPropagation();
// };

// const childClick = (eventHandler) => {
//     console.log("itemClick stop");
//     eventHandler.stopPropagation();
// };

// const parentClick = (eventHandler) => {
//     console.log("itemClick stop");
//     eventHandler.stopPropagation();
// };

// parent.addEventListener("click", parentClick);
// child.addEventListener("click", childClick);
// item.addEventListener("click", itemClick);

// const nav = document.querySelector(".nav");

// nav.addEventListener("click", handleClick);

// function handleClick(eventHandler) { 
//     const checkList = eventHandler.target.classList;

//     if(checkList.contains("active")) {
//         checkList.remove("active")
//     }
//     else {
//         checkList.add("active");
//     };
// }

// const ball = document.querySelector(".ball");

// ball.addEventListener("mousedown", onMouseDownHandler);

// function onMouseDownHandler(eventHandler) {
//     function move(pageX, pageY) {
//         ball.style.left = pageX - ball.offsetWidth / 2 + "px";
//         ball.style.top = pageY - ball.offsetHeight / 2 + "px";
//     }

//     move(eventHandler.pageX, eventHandler.pageY);

//     function onMouseMove(eventHandler) {
//         move(eventHandler.pageX, eventHandler.pageY);
//     }

//     document.addEventListener("mousemove", onMouseMove);

//     ball.onmouseup = function () {
//         document.removeEventListener("mousemove", onMouseMove)
//     }
// };