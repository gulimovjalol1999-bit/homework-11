//1-masala
// function countNum(arr) {
//   let maxCount = 0
//   let count = {};
//   let maxElement = null
//   for (const element of arr) {
//     count[element] = (count[element] || 0) + 1;
//     if (maxCount < count[element]) {
//         maxCount = count[element]
//         maxElement = element
//     }
//   }
//   return {element: maxElement, count: maxCount}
// }

// let arr = [3, 7, 3, 2, 3, 7, 7, 8, 7];
// console.log(countNum(arr));

//2-masala
// function countPair(arr) {
// let pair = []

// for (const num of arr) {
//     if (num % 2 === 0) {
//         pair.push(num)
//     }
// }
// return pair.length
// }

// console.log(countPair([2, 1, 2, 3, 4]));

//3-masala
// function uniqueElements(arr) {
//   let result = [];
//   let count = {};

//   for (let num of arr) {
//     count[num] = (count[num] || 0) + 1;
//   }

//   for (let num of arr) {
//     if (count[num] === 1) {
//     result.push(num)
//     }
// }
// return result
// }
// console.log(uniqueElements([1, 2, 2, 3, 4, 4, 5]));

//4-masala
// function strReverse(str) {
// return str.split(' ').reverse('').join(' ')
// }

// console.log(strReverse("Men JavaScript O'rganmoqdaman"));

//5-masala
// function isOnlyNumbers(str) {
// for (let element of str) {
//     if (element < '0' || element > '9') {
//         return false
//     }
// }
// return true
// }

// console.log(isOnlyNumbers("12345"));
// console.log(isOnlyNumbers("12s3f45"));

//6-masala
// function eIkkiMarta(arr) {
// return arr.filter(word => {
//     let matches = word.match(/e/g)
//     return matches && matches.length >= 2
// })
// }

// console.log(eIkkiMarta(["elephant", "apple", "tree", "cheese", "banana"]));

// function eIkkiMarta(arr) {
//   return arr.filter((word) => {
//     let count = 0;

//     for (const char of word) {
//       if (char === "e") count++;
//     }
//     return count >= 2;
//   });
// }

// console.log(eIkkiMarta(["elephant", "apple", "tree", "cheese", "banana"]));

//7-masala
// let arr = ["abs", "dog", "xyz", "apple"];

// function isAlphabetical(word) {
//   for (let i = 0; i < word.length - 1; i++) {
//     if (word[i] >= word[i + 1]) {
//       return false;
//     }
//   }
//   return true;
// }

// function isAlphabeticalwords(arr) {
//   return arr.filter(isAlphabetical);
// }

// console.log(isAlphabeticalwords(arr));

//8-masala
// function toArray(num) {
//     return num.toString().split('').map(Number);
// }

// function toNumber(arr) {
//     return Number(arr.join(''));
// }

// console.log(toArray(235));
// console.log(toArray(0));

// console.log(toNumber([2, 3, 5]));
// console.log(toNumber([0]));

//9-masala
// function measureDepth(arr) {
//     if (!Array.isArray(arr)) return 0;

//     let maxDepth = 1;

//     for (let item of arr) {
//         if (Array.isArray(item)) {
//             maxDepth = Math.max(maxDepth, 1 + measureDepth(item));
//         }
//     }

//     return maxDepth;
// }

// console.log(measureDepth([]));
// console.log(measureDepth([[]]));
// console.log(measureDepth([[[]]]));
// console.log(measureDepth([[[[[[[[[[[]]]]]]]]]]]));

//10-masala
// function sumNum(num) {
//   let sum = 0;
//   let digits = num.toString().split('')

//   for (let i = 0; i < digits.length; i++) {
//     sum += Number(digits[i]);
//   }
//   return sum;
// }

// console.log(sumNum(4567));
