function maxmin(arr) {
  let max = arr[0];
  let min = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return { max: max, min: min };
}
function SumOfCubes(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i * i * i;
  }
  return sum;
}
function NumOfTrue(arr) {
  let count = 0;
    if (arr.length === 0) {
      return 0;
    }
    for (let i = 0; i < arr.length; i++) {
     if (arr[i] === true) {
      count++;
     }
    }
    return count;
}
function Symmetrical(num) {
  let str = num.toString();
  return str === reverse(str);
}