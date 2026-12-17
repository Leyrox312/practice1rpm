"use strict";
//Часть 1
// let studentName: string = "lalal";
// let studentAge: number = 33;
// let isEnrolled: boolean = true;
// let middleName: null = null;
// let hobby: undefined = undefined;
Object.defineProperty(exports, "__esModule", { value: true });
// let city = "Санкт-Петербург";  // string
// let population = 8_000_000; // number
// let isCapital = false;     // boolean
//Часть 2
// let title: string = "авыв";
// title = 111; // Type 'number' is not assignable to type 'string'.
//
// let pages: number = 555;
// pages = "аав"; // Type 'string' is not assignable to type 'number'.
// let isRead: boolean = false;
// isRead = 1; // Type 'number' is not assignable to type 'boolean'.
// let userName: string = null; // Type 'null' is not assignable to type 'string'.
// //При strictNullChecks: true, null и undefined не могут быть присвоены переменным других типов.
// //Варианты исправления: Использовать объединение типов: let userName: string | null = null;
// //Инициализировать пустой строкой: let userName: string = "";
// //Использовать необязательный параметр или undefined: let userName: string | undefined = undefined;
// Часть 3
// function formatPrice(value: number): string {
//     return value.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " ₽";
// }
// function clamp(value: number, min: number, max: number): number {
//     return Math.min(Math.max(value, min), max);
// }
// function logMessage(message: string): void {
//     console.log(message);
// }
// function repeat(text: string, times: number = 2): string {
//     return text.repeat(times);
// }
// function describeUser(name: string, age?: number): string {
//     if (age !== undefined) {
//         return `${name}, возраст: ${age}`;
//     }
//     return name;
// }
// // правильные вызовы
// console.log(formatPrice(1234.5)); // "1 234,50 ₽"
// console.log(clamp(15, 0, 10)); // 10
// logMessage("Привет"); // "Привет"
// console.log(repeat("abc")); // "abcabc"
// console.log(describeUser("Иван")); // "Иван"
// console.log(describeUser("Иван", 25)); // "Иван, возраст: 25"
// //Неправильные вызовы
// formatPrice("1234.5"); // Ошибка: Argument of type 'string' is not assignable to parameter of type 'number'.
// clamp(15, 0, "10"); // Ошибка: Argument of type 'string' is not assignable to parameter of type 'number'.
// logMessage(123); // Ошибка: Argument of type 'number' is not assignable to parameter of type 'string'.
// repeat("abc", "3"); // Ошибка: Argument of type 'string' is not assignable to parameter of type 'number'.
// describeUser("Иван", "25"); // Ошибка: Argument of type 'string' is not assignable to parameter of type 'number | undefined'.   
// function logMessage(msg: string): void { //void - функция не возвращает ничего. 
//     console.log(msg);
// }
// function returnUndefined(): undefined { //undefined - функция возвращает undefined. Функция с типом возвращаемого значения undefined должна всегда возвращать undefined.
//     return undefined;
// }
//Часть 4
const library_1 = require("./library");
const books = [
    (0, library_1.createBook)("Возвышение Хоруса", "Дэн Абнетт", 2006),
    (0, library_1.createBook)("Лживые боги", "Грэм Макнилл", 2006),
    (0, library_1.createBook)("Галактика в огне", "Бен Каунтер", 2006),
];
if (books[0] && books[2]) {
    books[0] = (0, library_1.markAsRead)(books[0]);
    books[2] = (0, library_1.markAsRead)(books[2]);
}
books.forEach(book => console.log((0, library_1.getBookInfo)(book)));
console.log(`readed books: ${(0, library_1.countReadBooks)(books)}`);
