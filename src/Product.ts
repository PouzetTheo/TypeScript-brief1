import { ClothingSize, ShoeSize } from './enums';

export abstract class Product {
    productId: number
    name: string
    weight: number
    price: number

    constructor(productId: number, name: string, weight: number, price: number) {
        this.productId = productId
        this.name = name
        this.weight = weight
        this.price = price
    }

    displayDetails():string{
        return `ID : ${this.productId},Name : ${this.name},Weight :${this.weight},Price : ${this.price}€`;
    }

}
export class Clothing extends Product{
    size : ClothingSize;

    constructor(productId : number, name: string, weight: number, price : number, size : ClothingSize){
    super(productId, name, weight, price,);
    this.size = size;
}
}
export class Shoe extends Product {
    size: ShoeSize; 
    constructor(productId: number, name: string, weight: number, price: number, size: ShoeSize) {
        super(productId, name, weight, price);
        this.size = size; 
    }

    
    displayDetails(): string {
        return `${super.displayDetails()}, Size: ${this.size}`;
    }
}