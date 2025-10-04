//task1
let i = 1;
while (i <= 10) {
  console.log(i);
  i++;
}

//task2
let n = 1, Sum = 0;
while (n <= 50) {
  if (n % 2 !== 0) {
    Sum += n;
  }   
  n++;
}
console.log("Sum of odd numbers = " + Sum);

//factorial
let num = 5;
let fact = 1;
let j = 1;
while (j <= num) {
  fact *= j;
  j++;
}
console.log(`Factorial of 5 = `+ fact);

// //prime 
let num1 = 2; 

while (num1 <= 100) {
  let isPrime = true; // assume number is prime
  let k = 2;
  while (k < num1) {
    if (num1 % k === 0) {
      isPrime = false; 
      break;
    }
    k++;
  }
  if (isPrime) {
    console.log(num); 
  }
  num1++; 
}

// //Display Fibonacci series up to n terms using a while loop.
let n1 = 10; 
let a = 0, b = 1; 
let l = 1;

while (l <= n1) {
  console.log(a);  // print current term
  let next = a + b; // calculate next term
  a = b;            
  b = next;
  l++;
}
