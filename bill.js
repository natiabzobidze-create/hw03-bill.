//მეგობრები რესტორნის ანგარიშს ინაწილებენ
const billText ="87"
const friends = 4
const wallet = 25

//ტექსტად მოსული ანგარიში რიცხვად ვაქციოთ
const bill = Number(billText)

//გამოვთვალით ნაშთი და მთელი ნაწილი , რაც შეხვდებათ მეგობრებს

const leftover = bill%friends
const eachShare =(bill -leftover)/friends

const isFriendsEven = friends % 2 === 0
const isFriendsOdd = friends % 2 === 1

const canPay = wallet >=eachShare && bill>0
const isBillExact = leftover === 0


console.log("ანგარიში", bill);
console.log("მეგობრების რაოდენობა", friends);
console.log("თითოეულის გადასახდელი მთელი თანხა", eachShare);
console.log("ნაშთი", leftover);
console.log("მეგობრების რაოდენობა ლუწია",  isFriendsEven);
console.log("მეგობრების რაოდენობა კენტია" , isFriendsOdd);
console.log("ანგარიში უნაშთოდ იყოფა?" , isBillExact);
console.log("საფულეში საკმარისი თანხაა და ანგარიში 0-ზე მეტია", canPay);

// Number("ten")-ის დაბეჭდვა

console.log('Number("ten"):', Number("ten"));