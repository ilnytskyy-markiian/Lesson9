// -----1----
// Напишіть такий JavaScript, щоб після натискання на кнопку button, елемент
// <div id="text"> зникав.

const wrapperDiv = document.querySelector('div.wrapper');
const textDiv = wrapperDiv.querySelector('div[id="text"]');
const button = wrapperDiv.querySelector('button[id="button"]');

button.onclick = (eventHandler) => {
    if(textDiv.hidden === true) {
        textDiv.hidden = false;
    } else {
        textDiv.hidden = true;
    }
};

// -----2----
// Напишіть такий код, щоб після натискання на кнопку, вона зникала.

button.onclick = (eventHandler) => {
    if(eventHandler.target.hidden === true) {
        eventHandler.target.hidden = false;
    } else {
        eventHandler.target.hidden = true;
    }
};

// -----3----
// Створіть дерево, яке показує/приховує дочірні вузли при кліці