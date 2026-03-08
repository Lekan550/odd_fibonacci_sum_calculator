function sumFibs(num) {
  let a = 1, b = 1;
  let sum = 0;

  while (a <= num) {
    if (a % 2 !== 0) {
      sum += a;
    }
    const next = a + b;
    a = b;
    b = next;
  }

  return sum;
}

console.log(sumFibs(1));
console.log(sumFibs(4));
console.log(sumFibs(1000));
console.log(sumFibs(4000000));
console.log(sumFibs(75024));
console.log(sumFibs(75025));