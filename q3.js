var Order = /** @class */ (function () {
    function Order(orderid, customerName, orderAmount) {
        this.orderid = orderid;
        this.customerName = customerName;
        this.orderAmount = orderAmount;
    }
    return Order;
}());
var o = new Order(1, "Rakesh", 200);
console.log(o);
