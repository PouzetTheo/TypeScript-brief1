import { Customer } from "./Customer";
import { Clothing,Shoe } from "./Product";
import { order } from "./Order";
import { ClothingSize, ShoeSize } from "./enums";

const monFirstClient = new Customer(1,"Jean","Jean@ElementInternals.com");

const monTshirt = new  Clothing (100,"nike",2,10,ClothingSize.L);
const mesBasket = new Shoe(245,"Adidas",1,110, ShoeSize.T39);

const Commande = new order (1,monFirstClient);
Commande.addProduct(monTshirt);
Commande.addProduct(mesBasket);

Commande.displayOrderDetails();