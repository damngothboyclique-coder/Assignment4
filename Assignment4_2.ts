
class Product {
    readonly id: number; 
    name: string;
    price: number;
    quantity: number;

 
    constructor(id: number, name: string, price: number, quantity: number) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }


    sell(amount: number): void {
        if (amount > this.quantity) {
            console.log(`Error: Not enough stock for ${this.name}`);
        } else {
            this.quantity -= amount;
        }
    }

    restock(amount: number): void {
        this.quantity += amount;
    }
}

console.log("--- Part 2 Test ---");
const potion = new Product(1, "Health Potion", 50, 2);
potion.sell(3); 