var Restaurant = /** @class */ (function () {
    function Restaurant(restaurantname, locaton, rating) {
        this.restaurantname = restaurantname;
        this.location = locaton;
        this.rating = rating;
    }
    return Restaurant;
}());
var r = new Restaurant("bombay", "sanjan", 5);
console.log(r);
