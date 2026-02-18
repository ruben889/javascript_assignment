function tickUp(){
    counter = document.getElementById("counter").innerText;
    var  num = parseInt(counter,10)
    num += 1;
    document.getElementById("counter").innerHTML = num;
}

function tickDown(){
    counter = document.getElementById("counter").innerText;
    var  num = parseInt(counter,10)
    num -= 1;
    document.getElementById("counter").innerHTML = num;

}

function runForLoop(){
 const count = document.getElementById("counter").innerHTML;
 var counter = parseInt(count,10);
 var ans = ""

 for(let i = 0; i <= counter; i++)
 {
    ans += i + " "
 }

 document.getElementById("forLoopResult").innerHTML = ans;



}

function showOddNumbers(){
 const count = document.getElementById("counter").innerHTML;
 var counter = parseInt(count,10);
 var ans = ""

 for(let i = 0; i <= counter; i++)
 {
    if( i % 2 != 0)
    {
    ans += i + " "
    } 
}

 document.getElementById("oddNumberResult").innerHTML = ans;

}

function addMultiplesToArray(){
var oddStr =  document.getElementById("forLoopResult").innerHTML;
var arr = oddStr.split(" ");
var ans_arr = [];

for(let i = arr.length; i >= 0; i--)
{
    if(arr[i] % 5 == 0)
    {
        ans_arr.push(arr[i]);
    }
    // pop out empty space
   
}
ans_arr = ans_arr.slice(1)
console.log(ans_arr)

}

function printCarObject(){
    var type = document.getElementById("carType").value;
    var mpg = document.getElementById("carMPG").value;
    var color = document.getElementById("carColor").value;

    var car = {
        cType: type,
        cMPG: mpg,
        cColor: color
    };

    console.log(car);
}

function loadCar(num){
    var car;

    if(num === 1) car = carObject1;
    else if(num === 2) car = carObject2;
    else if(num === 3) car = carObject3;

    document.getElementById("carType").value = car.cType;
    document.getElementById("carMPG").value = car.cMPG;
    document.getElementById("carColor").value = car.cColor;
}


function changeColor(select){
    const colors = {
        1: "red",
        2: "green",
        3: "blue"
    }

    document.getElementById("styleParagraph").style.color = colors[select]
}