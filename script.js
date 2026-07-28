let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let timer = null;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function updateDisplay(){

    let h = String(hours).padStart(2,'0');
    let m = String(minutes).padStart(2,'0');
    let s = String(seconds).padStart(2,'0');
    let ms = String(milliseconds).padStart(2,'0');

    display.textContent = `${h}:${m}:${s}:${ms}`;
}

function stopwatch(){

    milliseconds++;

    if(milliseconds === 100){
        milliseconds = 0;
        seconds++;
    }

    if(seconds === 60){
        seconds = 0;
        minutes++;
    }

    if(minutes === 60){
        minutes = 0;
        hours++;
    }

    updateDisplay();
}

document.getElementById("start").onclick = function(){

    if(timer !== null) return;

    timer = setInterval(stopwatch,10);

}

document.getElementById("stop").onclick = function(){

    clearInterval(timer);
    timer = null;

}

document.getElementById("reset").onclick = function(){

    clearInterval(timer);
    timer = null;

    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    updateDisplay();
    laps.innerHTML = "";

}

document.getElementById("lap").onclick = function(){

    if(timer === null) return;

    const li = document.createElement("li");

    li.textContent = display.textContent;

    laps.appendChild(li);

}

updateDisplay();
