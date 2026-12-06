//-------   code 1 (Personalized Greeting)   -------//

 var name = prompt("Pls Enter your name : ");
 var age = Number(prompt("Pls Enter your age : "));
 var yearOfBorn = 2026 - age;
 console.log("Hello "+name+"! You are "+age+" years old and you were born around "+yearOfBorn);

//-------   code 2 (Currency Converter)   -------//

 var egp = Number(prompt("Pls Enter the amoumt you want to transfer : "));
 var usd = egp / 47.22;
 var eur = egp / 54.35;
 var gbp = egp / 61.95;
 console.log(egp+" EGP = $"+usd+" USD, €"+eur+" EUR, £"+gbp+" GBP");

//-------   code 3 (Even or Odd Checker)   -------//

var num = Number(prompt("Pls Enter a number : "));
if(num % 2 === 0){
    console.log(num+"  is an Even number!");
}
else{
    console.log(num+"  is an Odd number!");
    
}
 
//-------   code 4 (Time of day Greeting)   -------//

var hour = Number(prompt("Pls Enter a number : "));
if(hour>=0 && hour<=11){
    console.log("Good morning!");
}
 else if(hour>=12 && hour<=17){
    console.log("Good afternoon!");
}
 else if(hour>=18 && hour<=23){
    console.log("Good evening!");
 }

//-------   code 5 (Average Score Calculator)   -------//

var score1 = Number(prompt("Pls enter first number : "));
var score2 = Number(prompt("Pls enter second number : "));
var score3 = Number(prompt("Pls enter third number : "));
var avr = (score1+score2+score3)/3;
console.log("Avrage = "+avr);
if(avr>=50){
    console.log("Pass");
}
else{
    console.log("fail");
}

//-------   code 6 (Simple Calculator)   -------//

var num1 = Number(prompt("Pls enter first number : "));
var num2 = Number(prompt("Pls enter second number : "));
var operation = prompt("Pls enter the operation (+, -, *, /) : ");
var resalt;
    switch(operation){
        case "*" :
            result = num1 * num2;
            console.log(num1+" * "+num2+" = "+result);
            break;
        case "/" :
            result = num1 / num2;
            console.log(num1+" + "+num2+" = "+result);
            break;
        case "+" :
            result = num1 + num2;
            console.log(num1+" + "+num2+" = "+result);
                    break;
        case "-" :
            result = num1 - num2;
            console.log(num1+" - "+num2+" = "+result);
            break;

        default :
            console.log("Unknown operator!!");
                
                        
    }

//-------   code 7 (Multiplication Table)   -------//

var num = Number(prompt("Pls enter a number : "));
var result;
for(var i=0;i<=10;i++){
    result = num * i ;
    console.log(num +" * "+i+" = "+result);
    
}

//-------   code 8 (Even Numbers Printer)   -------//

var num = 10;
for(var  i=1;i<=10;i++){
    if(i%2===0){
        console.log(i);
    }
}

//-------   code 9 (Factorial Calculator)   -------//

var num = 5;
var fact = 1;
for(var i=1;i<=num;i++){
    fact = fact * i;
}
console.log("factorial 5 =  "+fact);

//-------   code 10 (Smallest Integer Finder)   -------//

var n = 1;
while(n * n <= 50){
    n++;
}
console.log("The smallest integer n such that n^2 > 50 is: " + n);

//-------   code 11 (Value Swapper)   -------//

var num1 = Number(prompt("Pls enter first number : "));
var num2 = Number(prompt("Pls enter second number : "));
console.log("Before swapping: num1 = " + num1 + ", num2 = " + num2);
num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;
console.log("After swapping: num1 = " + num1 + ", num2 = " + num2);

//-------   code 12 (Movie Access Checker)   -------//

var age = Number(prompt("Pls enter your age : "));
var hasTicket = Boolean(prompt("Do you have a ticket? (yes/no) : "));
if(age >= 18 || hasTicket === "yes"){
    console.log("Access granted: true");
}
else{
    console.log("Access granted: false");
}

//------   code 13 (Largest Number Finder)   -------//

var a = Number(prompt("Pls enter first number : "));
var b = Number(prompt("Pls enter second number : "));
var c = Number(prompt("Pls enter third number : "));
if(a > b){
    if(a > c){
        console.log("The largest number is: " + a);
    }
    else{
        console.log("The largest number is: " + c);
    }
}
else{
    if(b > c){
        console.log("The largest number is: " + b);
    }
    else{
        console.log("The largest number is: " + c);
    }
}

//-------   code 14 (Salary Calculator)   -------//

var hours = Number(prompt("Pls enter the number of hours worked : "));
var Rate = Number(prompt("Pls enter the hourly rate : "));
var regular;
var overtime;
if(hours > 40){
regular = 40 * Rate;
overtime = (hours - 40) * Rate * 1.5;

}
else{
    regular = hours * Rate;
    overtime = 0;
}
var total = regular + overtime;
console.log("Regular pay: $" + regular+", Overtime pay: $" + overtime + ", Total: $" + total);

//-------   code 15 (BMI Calculator)   -------//

var weight = Number(prompt("Pls enter your weight in kg : "));
var height = Number(prompt("Pls enter your height in meters : "));
var bmi = weight / (height * height);
if(bmi < 18.5){
    console.log("Your BMI is "+bmi.toFixed(2)+". You are underweight.");
}
else if(bmi >= 18.5 && bmi < 24.9){
    console.log("Your BMI is "+bmi.toFixed(2)+". You have a normal weight.");
}
else if(bmi >= 25 && bmi < 29.9){
    console.log("Your BMI is "+bmi.toFixed(2)+". You are overweight.");
}
else if(bmi >= 30){
    console.log("Your BMI is "+bmi.toFixed(2)+". You are obese.");
}

//-------   code 16 (Shopping Cart Total)   -------//

var amount = Number(prompt("Pls enter the total amount of your shopping cart : "));
var tax = amount / 10;
var discount ;
var finalPrice ;
if(amount > 100){
discount = amount / 20;
finalPrice = amount + tax - discount;
}
else{
    discount = 0;
    finalPrice = amount + tax;
}
console.log("Total amount: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final price: $" + finalPrice);

//-------   code 17 (ATM Simulator)   -------//

var currentBalance = Number(prompt("Pls enter your current balance : "));
var operation = prompt("Pls enter the operation (1:Balance, 2:Withdraw, 3:Deposit) : ");
var amount;
switch(operation){
    case "1" :
        console.log("Your current balance is: $" + currentBalance);
        break;
    case "2" :
        amount = Number(prompt("Pls enter the amount to withdraw : "));
        currentBalance = currentBalance - amount;
        console.log("You have withdrawn: $" + amount + ". Your new balance is: $" + currentBalance);
        break;
    case "3" :
        amount = Number(prompt("Pls enter the amount to deposit : "));
        currentBalance = currentBalance + amount;
        console.log("You have deposited: $" + amount + ". Your new balance is: $" + currentBalance);
        break;
    default :
        console.log("Unknown operation!!");
}

//-------   code 18 (FizzBuzz)   -------//

var num = 100;
for(var i=1;i<=num;i++){
    if(i % 3 === 0 && i % 5 === 0){
        console.log("FizzBuzz");
   
    }
    else if(i % 5 === 0){
        console.log("Buzz");
    }
   else if(i % 3 === 0 ){
        console.log("Fizz");
    }
    else{
        console.log(i);
    }   
}

//-------   code 19 (Star Pattern Printer)   -------//

var rows = Number(prompt("Pls enter the number of rows for the star pattern : "));
for(var i=1;i<=rows;i++){
    var line = "";
    for(var j=1;j<=i;j++){
        line += "* ";
    }
    console.log(line);
}

//-------   code 20 (Sum of Digits)   -------//

var num = prompt("Pls enter a number : ");
var sum = 0;
for(var i=0;i<num.length;i++){
    sum += Number(num[i]);
}
console.log("The sum of the digits of " + num + " is: " + sum);
