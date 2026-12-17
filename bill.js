// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = Math.floor(bill / friends);

console.log(bill);
console.log(typeof bill);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
const isEven = friends % 2 === 0;

console.log("Is friends count even?", isEven);
const canPay = wallet >= share && bill > 0;

console.log("Can pay:", canPay);
console.log(Number("ten")); // NaN-ს აჩვენებს, რადგან "ten" რიცხვად ვერ გარდაიქმნება.