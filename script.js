const buttons = document.querySelectorAll(".drum");

buttons.forEach(button => {
    button.addEventListener("click", function () {
        const key = this.getAttribute("data-key");
        playSound(key);
        animateButton(key);
    });
});

document.addEventListener("keydown", function (event) {
    const key = event.key.toLowerCase(); // IMPORTANT FIX
    playSound(key);
    animateButton(key);
});

function playSound(key) {

    switch (key) {
        case "n":
            new Audio("https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3").play();
            break;
        case "i":
            new Audio("https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3").play();
            break;
        case "v":
            new Audio("https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3").play();
            break;
        case "e":
            new Audio("https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3").play();
            break;
        case "t":
            new Audio("https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3").play();
            break;
        case "h":
            new Audio("https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3").play();
            break;
        case "a":
            new Audio("https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3").play();
            break;
        default:
            return;
    }
}

function animateButton(key) {
    const activeButton = document.querySelector(`[data-key="${key}"]`);

    if (activeButton) {
        activeButton.classList.add("pressed");

        setTimeout(() => {
            activeButton.classList.remove("pressed");
        }, 100);
    }
}
