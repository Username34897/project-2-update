function changeColor(indexbody) {
    let square = document.getElementById(indexbody);
    let randomColor = getRandomColor();
    square.style.backgroundColor = randomColor;
}

function getRandomColor(){
    var letters = '0123456789ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

var box1 = document.getElementById("picturas");
var boxLeft1 = 0;
function slide1(){
    console.log(box1.style.left);
    box1.style.right = boxLeft1 + "px";
    boxLeft1 ++;
    if(boxLeft1 > 500 - 50){
        clearInterval(timer1);
    }
}
var timer1 = setInterval(slide1, 10);

var box2 = document.getElementById("picturasy");
var boxRight1 = 0;
function slide2(){
    console.log(box2.style.right);
    box2.style.left = boxRight1 + "px";
    boxRight1 ++;
    if(boxRight1 > 500 - 50){
        clearInterval(timer2);
    }
}
var timer2 = setInterval(slide2, 10);

var box3 = document.getElementById("picturaso");
var boxLeft2 = 0;
function slide3(){
    console.log(box3.style.left);
    box3.style.right = boxLeft2 + "px";
    boxLeft2 ++;
    if(boxLeft2 > 500 - 50){
        clearInterval(timer3);
    }
}
var timer3 = setInterval(slide3, 10);