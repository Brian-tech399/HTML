window.onload = function(){

    var seconds = 0;
    var miliseconds = 0;

    var displaySeconds = document.getElementById("seconds");
    var displayMiliseconds = document.getElementById("miliseconds");

    var startButton = document.getElementById("start");
    var stopButton = document.getElementById("stop");
    var resetButton = document.getElementById("reset");

    var interval;

    startButton.onclick = function(){
        clearInterval(interval);
        interval = setInterval(startTimer, 10);
    };

    stopButton.onclick = function(){
        clearInterval(interval);
    };

    resetButton.onclick = function(){
        clearInterval(interval);

        seconds = 0;
        miliseconds = 0;

        displayMiliseconds.innerHTML = "00";
        displaySeconds.innerHTML = "00";
    };
    
    function startTimer(){
        miliseconds++;
        if(miliseconds <= 9){
            displayMiliseconds.innerHTML = "0" + miliseconds;
        }
        if(miliseconds > 9){
            displayMiliseconds.innerHTML = miliseconds;
        }
        
        if(miliseconds > 99){
            seconds++;
            displaySeconds.innerHTML = "0" + seconds;

            miliseconds = 0;
            displayMiliseconds.innerHTML = "00";
        }

        if(seconds > 9){
            displaySeconds.innerHTML = seconds;
        }
    }
}
