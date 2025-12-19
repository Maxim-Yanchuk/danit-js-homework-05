// 'use strict'


// // // Практичні завдання

// //1. Напишіть функцію, яка повертає частку двох чисел. 
// //   Виведіть результат роботи функції в консоль.

// // - Отримати за допомогою модального вікна браузера два числа. 
// //   Провалідувати отримані значення(перевірити, що отримано числа).
// //   Якщо користувач ввів не число, запитувати до тих пір,
// //   поки не введе число


// /**
//  * 
//  * @param {string} masage - Текст повідомлення, який показується у вікні prompt.
//  * @returns {number} - Число, введене користувачем.
//  */
// const readNumber = function(masage) {
//   while (true) {
//     const userInput = prompt(masage)

//     if (userInput === null) {
//       console.error('Ви скасували операцію')
//       continue
//     }

//     const trimmedInput = userInput.trim()

//     if (trimmedInput === '') {
//       console.error('Ви нічого не ввели')
//       continue
//     }

//     const parsedNumber = Number(trimmedInput)

//     if (Number.isNaN(parsedNumber)) {
//       console.error('Введіть число')
//       continue
//     }

//     return parsedNumber
//   }

// }

// /**
//  * 
//  * @param {string} masage - Текст повідомлення для користувача.
//  * @returns {number} - Число, відмінне від нуля.
//  */
// const readNonZeroNumber = function (masage) {
//   while (true) {
//     const value = readNumber(masage)

//     if (value === 0) {
//       console.error ('На 0 ділити не можна')
//       continue
//     }

//     return value
//   }

// }

// // /**
// //  * 
// //  * @returns {number} - Результат ділення першого числа на друге.
// //  */
// // const calculateDivisionResult = function () {
// //   const firstNumber = readNumber('перше число')
// //   const secondNumber = readNonZeroNumber('друге число')

  

// //   return firstNumber / secondNumber
// // }

// // const result = calculateDivisionResult()
// // console.log(`Результат ділення: ${result}`)


// // 2. Завдання: Реалізувати функцію, яка виконуватиме математичні 
// //    операції з введеними користувачем числами.


// // - Отримати за допомогою модального вікна браузера математичну 
// //   операцію, яку потрібно виконати. Сюди може бути введено 
// //   +, -, *, /. Провалідувати отримане значення.Якщо користувач 
// //   ввів не передбачене значення, вивести 
// //   alert('Такої операції не існує').

// /**
//  * 
//  * @param {string} masager - Текст повідомлення для користувача.
//  * @returns {string} Один з операторів: "+", "-", "*", "/".
//  */
// const readMathOperator = function (masager) {
//   while (true) {
//     const userInput = prompt(masager)

//     if (userInput === null) {
//       console.error('Ви скасували операцію')
//       continue
//     }

//     const trimmedInput = userInput.trim()

//     if(trimmedInput === '') {
//       console.error('Ви нічого не ввели')
//       continue
//     }

//     const operator = trimmedInput
//     if (operator === '+' || operator === '-' ||
//         operator === '*' || operator === '/'    ) {
//       return operator
//     }else {
//       alert('Такої операції не існує')
//       continue
//     }

//   }
// }

// /**
//  * 
//  * @returns {string} Рядок з описом операції та результатом 
//  *                   (наприклад, "2 + 3=5")
//  */
// const calculateExpression = function () {
//   const firstNumber = readNumber('перше число')
//   const operator = readMathOperator('Введіть оператор + * - /')

//   const secondNumber = operator === '/' ? readNonZeroNumber('Введіть друге число (не 0)') : readNumber('Ведіть друге число')

//   let result

//   switch (operator) {
//     case '+' : 
//     result = firstNumber + secondNumber
//       break

//     case '-' : 
//     result = firstNumber - secondNumber
//       break

//     case '*' : 
//     result = firstNumber * secondNumber
//     break

//     case '/' :
//       result = firstNumber / secondNumber

//   }

//   return `${firstNumber} ${operator} ${secondNumber} = ${result}`;

// }

// const resultExpression = calculateExpression()
// console.log(resultExpression)


// 3. Опціонально. Завдання:

//   Реалізувати функцію підрахунку факторіалу числа.
//   Технічні вимоги:
// - Отримати за допомогою модального вікна браузера 
//   число, яке введе користувач.
// - За допомогою функції порахувати факторіал числа, 
//   яке ввів користувач і вивести його на екран.
// - Використовувати синтаксис ES6 для роботи зі 
//   змінними та функціями.

/**
 * 
 * @param {string} message - Текст повідомлення у вікні prompt.
 * @returns {number} Коректне ціле невід'ємне число.
 */
const readNonNegativeInteger = function (message) {
  while (true) {
    const userInput = prompt(message)

    if (userInput === null) {
      console.error('Ви скасували введення. Потрібно ввести число.')
      continue
    }

    const trimmedInput = userInput.trim()

    if (trimmedInput === '') {
      console.error('Ви нічого не ввели. Спробуйте ще раз.')
      continue
    }

    const parsedNumber = Number(trimmedInput)

    if (Number.isNaN(parsedNumber)) {
      console.error('Помилка: введено не число. Спробуйте ще раз.')
      continue
    }

    if (!Number.isInteger(parsedNumber)) {
      console.error('Потрібно ввести ціле число (без коми).')
      continue
    }

    if (parsedNumber < 0) {
      console.error('Факторіал визначений тільки для чисел 0 і більше.')
      continue
    }

    return parsedNumber

  }
}

/**
 * 
 * @param {number} n - Ціле невід'ємне число.
 * @returns {number} Факторіал числа n (n!).
 */
const calculateFactorial = function(n) {
  if (n <= 1) {
    return 1;
  }

  return n * calculateFactorial(n - 1);

}

const runFactorialProgram = function () {
  const number = readNonNegativeInteger('Введіть ціле число (0 або більше) для факторіалу:')
  const result = calculateFactorial(number)

  console.log(`${number}! = ${result}`)

}

runFactorialProgram()
















