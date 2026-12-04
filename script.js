
const button = document.getElementById("openButton");
const envelope = document.getElementById("envelope");
const message = document.getElementById("message");

button.addEventListener("click", function() {
    const music = document.getElementById("bgMusic");

    music.volume = 0.3;

    music.play();    
    envelope.querySelector(".flap").style.transform =
        "rotateX(180deg)";

    setTimeout(function() {
        message.classList.remove("hidden");
    }, 800);

    button.style.display = "none";

});
