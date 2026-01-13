//1-masala
// function findUniqueWords(str) {
// const words = str.split(' ')

// return words.filter(word => words.indexOf(word) === words.lastIndexOf(word)).join(' ')
// }

// console.log(findUniqueWords("apple banana apple orange banana orange grape cherry"));


//2-masala
// function findLongestWord(arr) {
//     let longest = ""
    
//     for (const element of arr) {
//         if (element.length > longest.length) {
//             longest = element
//         }
//     }
// return longest
// }

// console.log(findLongestWord(["apple", "banana", "grapefruit", "kiwi"]));


//3-masala
// function reverseNumbers(str) {
//     let arr = str.split('')
//     let numbers = []
//     let result = ""  
    
//     for (const ch of arr) {
//         if (ch >= "0" && ch <= "9") {
//             numbers.push(ch)
//         }
//     }

//     for (const ch of arr) {
//         if (ch >= "0" && ch <= "9") {
//             result += numbers.pop()
//         }else{
//             result += ch
//         }
//     }
//     return result
// }
// console.log(reverseNumbers("ab1cd2l3df"));


//4-masala
// function findCommonElements(arr1, arr2) {
// let result = []

// for (let i = 0; i < arr1.length; i++) {
//   for (let j = 0; j < arr2.length; j++) {
//     if (arr1[i] === arr2[j]) {
//         result.push(arr1[i])
//     }
//   }
// }
// return result
// }

// let arr1 = [1, 2, 3, 4, 5]
// let arr2 = [4, 5, 6, 7, 8]
// console.log(findCommonElements(arr1,arr2));


// function findCommonElements(arr1, arr2) {
// return arr1.filter(el => arr2.includes(el))
// }

// let arr1 = [1, 2, 3, 4, 5]
// let arr2 = [4, 5, 6, 7, 8]
// console.log(findCommonElements(arr1, arr2));


//5-masala
// function formatNumber(numbers) {
// let arecode = numbers.slice(0, 3).join('')
// let firstPart = numbers.slice(3, 6).join('')
// let secondPart = numbers.slice(6).join('')

// return `(${arecode}) - ${firstPart} - ${secondPart}`
// }

// console.log(formatNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]));
