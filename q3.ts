class Order {
    orderid:number;
    customerName:String;
    orderAmount:number;

    constructor(orderid:number,customerName:String,orderAmount:number){
    this.orderid=orderid;
    this.customerName=customerName;
    this.orderAmount=orderAmount;


    }
}
const o = new Order(1,"Rakesh",200);
console.log(o);
