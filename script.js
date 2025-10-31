
function add(){
 calculate((a,b)=>a+b);
 }
 function subtract(){
 calculate((a,b)=>a-b);
 }
 function multiply(){
 calculate((a,b)=>a*b);
 }
 function divide(){
 calculate((a,b)=>{
 if(b==0) return "Error: Divide by 0";
 return a/b;
 });
 }
 function calculate(operation){
 let a = parseFloat(document.getElementById("num1").value);
 let b = parseFloat(document.getElementById("num2").value);
 if(isNaN(a) || isNaN(b)){
 document.getElementById("result").innerHTML = "Please enter valid numbers!";
 } else {
 document.getElementById("result").innerHTML = "Result: " + operation(a,b);
 }
 }
 function clearResult(){
 document.getElementById("num1").value = "";
 document.getElementById("num2").value = "";
 document.getElementById("result").innerHTML = "";
 }