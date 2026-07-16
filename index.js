const timer_screen = document.getElementById('p')
const inp = document.getElementById('inp')
const btn = document.getElementById('btn')
const stopBtn = document.getElementById('stop-btn')

const music = new Audio('music.mp3')
let myInterval;
btn.addEventListener('click', function(){
    clearInterval(myInterval);

    music.play();

    let startTime = +inp.value;
    timer_screen.style.color = "darkslategray";

    myInterval = setInterval(function(){

        if (startTime <= 0){
            clearInterval(myInterval);
            music.pause();
            timer_screen.textContent = "Time is UP!!!"
            timer_screen.style.color = "red";
            return;
        }

        timer_screen.textContent = startTime;
        startTime--;
    }, 1000);
})

stopBtn.addEventListener('click', function() {
    clearInterval(myInterval);
    music.pause();
    music.currentTime = 0;
    timer_screen.textContent = "Stopped";
    timer_screen.style.color = "red";
})