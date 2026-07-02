//===========CODE WITH ERRORS===========
/*
function calculateSum(numbers) {
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
      sum += number[i]
    }  
    return sum
  }
numbers = [1, 2, 3, 4, 5];
console.log("Sum: " + calulateSum(numbers)); */

//=================error after running ESLint=========================
/*
/path/to/DebuggingWithESLint/calculate.js
  1:10  error  'calculateSum' is defined but never used  no-unused-vars
  4:14  error  'number' is not defined                   no-undef
  8:1   error  'numbers' is not defined                  no-undef
  9:23  error  'calulateSum' is not defined              no-undef
  9:35  error  'numbers' is not defined                  no-undef

✖ 5 problems (5 errors, 0 warnings)
*/


//===========CORRECTED CODE===========

 function calculateSum(numbers) {
    let sum = 0;
    let i;
    
    for (i = 0; i < numbers.length; i++) {
      sum += numbers[i]
    }  

    return sum;
}
let numbers = [1, 2, 3, 4, 5];
console.log("Sum: " + calculateSum(numbers));
