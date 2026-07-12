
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

class Hero {
    name: string;
    hp: number;
    inventory: Product[];

    constructor(name: string, hp: number) {
        this.name = name;
        this.hp = hp;
        this.inventory = [];
    }

   
    addItem(item: Product): void {
        this.inventory.push(item);
    }

 
    useItem(itemName: string): void {
        const itemIndex = this.inventory.findIndex(item => item.name === itemName);

        if (itemIndex !== -1) {
            const item = this.inventory[itemIndex];
            item.quantity -= 1;
            
            console.log(`${this.name} used ${item.name}. Remaining: ${item.quantity}`);

            if (item.quantity === 0) {
                this.inventory.splice(itemIndex, 1);
            }
        } else {
            console.log(`Item '${itemName}' not found in inventory.`);
        }
    }

    
    takeDamage(damage: number): void {
        this.hp -= damage;
        if (this.hp <= 0) {
            this.hp = 0;
            console.log(`Game Over: ${this.name} has fallen!`);
        }
    }
}


console.log("--- Part 3 & 4 Test Run ---");
const arthur = new Hero("Arthur", 100);
const potion = new Product(1, "Health Potion", 50, 2);


arthur.addItem(potion);
arthur.useItem("Health Potion"); 
arthur.useItem("Health Potion"); 


arthur.takeDamage(120); 