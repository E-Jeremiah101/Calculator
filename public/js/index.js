const display = document.getElementById("display");
const displayTotal = document.getElementById("displayTotal"); 

let justCalculated = false; //flag to track down recent calculation

function appendToDisplay(input){
  const operators = ["+", "-", "*", "/"];
  const lastChar = display.value.slice(-1);
  //if last action was a calculation and input a numbe, reset display
  if(justCalculated){
    if(/[0-9.]/.test(input)){
      display.value = "";
    displayTotal.value = "";
    } else if(operators.includes(input)){
      display.value = displayTotal.value;
  
    } 
    justCalculated = false;

  } 
  // Prevent double operator input

  if (operators.includes(lastChar) && operators.includes(input)) {
    display.value = display.value.slice(0, -1) + input;
    return; // Don't add operator twice
  }
  display.value += input;
}

function clearDisplay(){
     display.value  = "";
     displayTotal.value = "";
     justCalculated = false; 
}
function calculate(){
    
     try{
        const result= eval(display.value) 
        displayTotal.value = result;
        justCalculated = true; 
     }
     catch(error){
        display.value = "Error"
        justCalculated = false;
     }
}