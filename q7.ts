class Restaurant{
    restaurantname:string;
    location:string;
    rating:number;

    constructor(restaurantname:string,locaton:string,rating:number){
        this.restaurantname=restaurantname;
        this.location=locaton;
        this.rating=rating;
    }
}
const r = new Restaurant("bombay","sanjan",5);
console.log(r);
