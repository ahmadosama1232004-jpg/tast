let but = document.getElementById("but");
let hide = document.getElementById("hide");
let icon = document.getElementById("icon");
let countdownSpan = document.getElementById("countdown");

let timer;

icon.style.display = "none";
countdownSpan.style.display = "none";

but.onclick = function () {

    hide.style.visibility = "visible";

    clearInterval(timer);

    let timeLeft = 5;
    countdownSpan.textContent = timeLeft;
    countdownSpan.style.display = "flex";
    icon.style.display = "none";

    timer = setInterval(function () {

        timeLeft--;
        countdownSpan.textContent = timeLeft;

        if (timeLeft == 0) {
            clearInterval(timer);
            countdownSpan.style.display = "none";
            icon.style.display = "inline";
        }

    }, 1000);

};

icon.onclick = function () {
    hide.style.visibility = "hidden";
};




