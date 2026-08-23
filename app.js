var timer;
var timeleft = 25 * 60
var timercontent = document.getElementById("timer")

console.log(timeleft)

var min = Math.floor(timeleft / 60) 

var minutes = min

var sec = Math.floor(timeleft % 60)

var second = sec

console.log(min)
console.log(sec)


function updatedisplay(){

    var min = Math.floor(timeleft / 60) 

    var sec = Math.floor(timeleft % 60)

    timercontent.textContent = `${min.toString().padStart(2, "0")} : ${sec.toString().padStart(2, "0")}`;

}

function starttimer(){
    if(!timer){
        timer = setInterval(() => {
            if(timeleft > 0){
                timeleft--
                updatedisplay()
            }
            else{
                clearInterval(timer)
                timer = null
            }
        }, 1000)
    }
}

function resettimer() {
    clearInterval(timer)
    timer = null

    timeleft = 25 * 60
    updatedisplay()
}

function stoptimer(){
    clearInterval(timer)
    timer = null
}

function longbreak(){
    stoptimer()
    timeleft = 15 * 60
    starttimer()

}
function shortbreak(){
    stoptimer()
    timeleft = 5 * 60
    starttimer()

}
updatedisplay()