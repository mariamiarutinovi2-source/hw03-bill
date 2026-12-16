// bill.js - რესტორნის ანგარიშის გამყოფი კალკულატორი

const billText = "87"; // ანგარიში მოდის ტექსტის (string) სახით
const friends = 4;     // მეგობრების რაოდენობა
const wallet = 25;       // თანხა თითოეული მეგობრის საფულეში

// 1. ტექსტის რიცხვად გადაქცევა
const bill = Number(billText);

// 2. ნაშთის პოვნა (%) ოპერატორით
const leftover = bill % friends;

// 3. თითოეული მეგობრის წილის დათვლა მთელი რიცხვით
const eachShare = (bill - leftover) / friends;

console.log("ანგარიში:", bill);
console.log("თითოეული იხდის:", eachShare);
console.log("დარჩენილი ნაშთი:", leftover);

// 4. შემოწმება: მეგობრების რაოდენობა ლუწია თუ კენტი (%) და (===) ოპერატორებით
const isEvenFriends = friends % 2 === 0;
console.log("მეგობრების რაოდენობა ლუწია?", isEvenFriends);

// 5. რთული შემოწმება: ორი პირობის გაერთიანება && (და) ოპერატორით
// პირობა: საფულეში საკმარისი თანხაა (მეტი ან ტოლია წილზე) და ანგარიში 0-ზე მეტია
const canPay = wallet >= eachShare && bill > 0;
console.log("შეუძლიათ გადახდა?", canPay);

// 6. შემოწმება || (ან) ოპერატორით (დამატებითი მაგალითისთვის)
const hasIssue = bill <= 0 || friends <= 0;
console.log("არის რაიმე შეცდომა მონაცემებში?", hasIssue);

// 7. Number("ten")-ის შემოწმება
console.log(Number("ten")); 
// კომენტარი: Number("ten") ბეჭდავს NaN-ს (Not a Number), რადგან სიტყვა "ten" არ შეიცავს ციფრებს და JavaScript-ს არ შეუძლია მისი რიცხვად გარდაქმნა.