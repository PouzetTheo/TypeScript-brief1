import { Customer } from "./Customer"
import { Product } from "./Product"

export class order {
    orderId: number;
    customer: Customer;
    products: Product[];

    constructor(orderId: number, customer: Customer) {
        this.orderId = orderId;
        this.customer = customer;
        this.products = [];
    }
        addProduct(product : Product): void {
            this.products.push(product);
        }
        calculateTotal(): number{
            let total = 0;
            for (let p of this.products){
                total += p.price
            }
            return total;

        }
displayOrderDetails(): void{
    console.log(`Order ID: ${this.orderId}`);
    console.log(this.customer.displayInfo());
    console.log("Products:");
    this.products.forEach(p => {
        console.log(`- ${p.displayDetails()}`);
    });
    console.log(`Total Price: ${this.calculateTotal()}`);
}
    
}
