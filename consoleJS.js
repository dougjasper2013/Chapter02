let firstName = "Fred";
console.log(typeof firstName);
let score = 0;
console.log(typeof score);
let date = new Date(2022, 10, 1);
console.log(typeof date);

score = "ten";
console.log(typeof score);

// let unitPrice: number;
// unitPrice = "ten";

function calculateTotalPrice(
    unitPrice: number,
    quantity: number,
    discount: number,
): number {
    const priceWithoutDiscount = unitPrice * quantity;
    const discountAmount = priceWithoutDiscount * discount;

    return (
        priceWithoutDiscount - discountAmount
    );
}
//let total: number = calculateTotalPrice(3.99, 10, 0.2);
//console.log(total);

let total: string = calculateTotalPrice(3.99, "ten", 0.2);
console.log(total);

let flag: boolean = false;

flag = "table";

let today: Date;
today = new Date();

// today.addMonths(2);

console.log(today);
console.log(today.getDate());

let flag: any;

flag = true;

flag = "ten";

fetch("https://swapi.dev/api/people/2")
  .then((response) => response.json())
  .then((data: unknown) => {
    if (isCharacter(data)) {
      console.log("name", data.name);
    }
  });

function isCharacter(character: any): character is { name: string } {
  return "name" in character;
}

const numbers: number[] = [];
numbers.push(1);
numbers.push(2);
console.log(numbers);

numbers.push("ten");

let table = {name: "Table", unitPrice: 450};

table.discount = 0.1;

const table: { name: string, unitPrice?: number } = {name: "Table", };

type Purchase = (quantity: number) => void;
type Product = { name: string; unitPrice?: number; purchase: Purchase };

let table: Product = {
  name: "Table",
  purchase: (quantity) => console.log(`Purchased ${quantity} tables`),
};
table.purchase(4);

let chair: Product = {
  name: "Chair",
  unitPrice: 40,
  purchase: (quantity) => console.log(`Purchased ${quantity} chairs`),
};

type DiscountedProduct = Product & { discount: number };
let chairOnSale: DiscountedProduct = {
  name: "Chair on Sale",
  unitPrice: 30,
  discount: 5,
  purchase: (quantity) => console.log(`Purchased ${quantity} chairs on sale`),
};

type RGB = "red" | "green" | "blue";
let color: RGB = "red";
color = "yellow";