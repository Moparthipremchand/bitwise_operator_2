// ### *1.*
// Write a switch statement that takes a number (1–7) and prints the weekday name (1 = Monday, 7 = Sunday).


let n1=+prompt("enter number from 1 to 7 to print week")
switch(n1){
    case 1:
        console.log("sunday")
        break
    case 2:
        console.log("monday")
        break
    case 3:
        console.log("tuesday")
        break
    case 4:
        console.log("wednesday")
        break
    case 5:
        console.log("thirsday")
        break
    case 6:
        console.log("friday")
        break
    case 7:
        console.log("saturday")
        break
    default:
        console.log("enter number ")
        
}


// ### *2.*
// Write a switch statement that takes a traffic light color ("red", "yellow", "green") and prints the correct action (e.g., “Stop”, “Ready”, “Go”).

let lights=prompt("enter traffic light olors")
switch(lights){
    case "red":
        console.log("stop")
        break
    case "yellow":
        console.log("get ready to go")
        break
    case "green":
        console.log("go")
        break
    default:
        console.log("enter only traffic colors")
}

// ### *3.*
// Create a switch that takes a month number (1–12) and prints how many days the month has (ignore leap year).
let month=+prompt("enter mont number 1 to 12")
switch(month){
    case 1:
        console.log("jan 31 days")
        break
    case 2:
        console.log("feb 28 days")
        break
    case 3:
        console.log("mar 31 days")
        break
    case 4:
        console.log("apr 30 days")
        break
    case 5:
        console.log("may 31 days")
        break
    case 6:
        console.log("jun 30 days")
        break
    case 7:
        console.log("jul 31 days")
        break
    case 8:
        console.log("aug 31 days")
        break
    case 9:
        console.log("sep 30 days")
        break
    case 10:
        console.log("oct 31 days")
        break
    case 11:
        console.log("nov 30 days")
        break
    case 12:
        console.log("dec 31 days")
        break 
    default:
        console.log("please enter month ")
}



// ### *4.*
// Write a switch statement to determine the type of fruit price category:
// * "apple"
// * "banana"
// * "mango"
// * "orange"
//   Return a message for each.
let fruit=prompt("select apple🍎 or banana🍌 or mango🥭 or orange🟠")
switch(fruit){
    case "apple":
        console.log("Apple price category: High 🍎")
        break
    case "banana":
        console.log("Banana price category: Low 🍌")
        break
    case "mango":
        console.log("Mango price category: Medium 🥭")
        break
    case "orange":
        console.log("Orange price category: Medium 🟠")
        break
    default:
        console.log("Fruit not available")
}




// ### *5.*
// Write a switch that takes a grade letter (A, B, C, D, F) and prints a corresponding message (e.g., “Excellent”, “Good”, etc.).
let marks=+prompt("enter your marks")
switch(true){
    case (marks<=100 && marks >85):
        console.log(" A grade")
        break
    case (marks<=85 && marks >60):
        console.log("B grade")
        break
    case (marks<=60 && marks >45):
        console.log("C grade")
        break
    case (marks<=45 && marks >35):
        console.log("D grade")
        break
    case ( marks>=0 && marks<=35) :
        console.log("fail")
        break
    default:
        console.log("enter valid marks")
}


// ### *6.
// Write a switch statement for a simple calculator that takes an operator (+, -, *, /) and prints which operation will be performed.
let operator = prompt("Enter operator (+, -, *, /)")

switch (operator) {
    case "+":
        console.log("Addition will be performed")
        break
    case "-":
        console.log("Subtraction will be performed")
        break
    case "*":
        console.log("Multiplication will be performed")
        break
    case "/":
        console.log("Division will be performed")
        break
    default:
        console.log("Invalid operator")
}

// ### *7.*
// Write a switch to check the type of vehicle ("car", "bus", "bike", "truck") and print a category message.
let vehicle = prompt("Enter vehicle type (car, bus, bike, truck)")

switch (vehicle) {
    case "car":
        console.log("Car: Private passenger vehicle 🚗")
        break
    case "bus":
        console.log("Bus: Public transport vehicle 🚌")
        break
    case "bike":
        console.log("Bike: Two-wheeler vehicle 🏍️")
        break
    case "truck":
        console.log("Truck: Heavy transport vehicle 🚚")
        break
    default:
        console.log("Unknown vehicle type")
}

// ### *8.
// Write a switch that takes a number (1–3) and prints one of the following:
// 1 → “Small”
// 2 → “Medium”
// 3 → “Large”
let num = +prompt("Enter a number (1-3)")

switch (num) {
    case 1:
        console.log("Small")
        break
    case 2:
        console.log("Medium")
        break
    case 3:
        console.log("Large")
        break
    default:
        console.log("Invalid number")
}




/*
conditional statments
types:
if
    if (condation){
    true block
    }
if else
        if (condation){
    true block
    }else{
        false block
    }
if else if
    if (condition){
    }else if (condition){
    }else if (condition){
    }else{
    }
switch
    switch(identifier){
        case1:
            statement
            break
        case2:
            statement
            break
        defalt
            statement
    }

tartary


truety values

    " ",[],{},function(){},1,string,true

false values
    0,false,"",null, undefined, nan
*/

if(2<5){
    console.log("welcome")
}

if (0){
    console.log("hello")
}else{
    console.log("false value")
}

let user="ramu"
let password=12345
if (user=="ramu" && password=="12345"){
    alert("welcome to the broweser")

}else{
    console.log("check user name and password")
}


let age=19
if (age>18){
    console.log("eligible for vote")
}else{
    console.log("not eligible for vote")
}


let temp=9
if (temp<10){
    console.log("snow out side")
    console.warn("dont go out side")
}else{
    console.log("its cool")
}


if(true){
    console.log("first out put")
    if (true){
        console.log("2nd out put")
        if(false){
            console.log("3rd output")
        }else{
            console.log("4th false out put")
        }
    }else{
        console.log("ok")
        if (true){
            console.log("false else block")
        }
    }
}

if(true){
    console.log("true")
}else if(true){
    console.log("else if statement")
}else if (true){
    console.log("2nd else if")
}else{
    console.log("else statment")
}



let signal1=parseInt("enter number")
let signal2=+prompt("enter number ")

let signal=prompt("enter the signal")
if (signal==="yellow"){
    console.log("ready to go")
}else if (signal=="green"){
    console.log("go")
}else if(signal==="left"){
    console.log("go left")
}else if (signal=="right"){
    console.log("go to right")
}else if (signal=="red"){
    console.log("stop")
}else{
    console.log("cm convey is going stop")
}


let broweser="chrome"
switch(broweser){
    case "chrome":
        console.log("welcome to chrome broweser")
        break 
    case "fireox":
        console.log("welcome to fire fox")
        break
    case "safari":
        console.log("welcome to safari")
        break
    default:
        console.log("invslid broweser ")
}

