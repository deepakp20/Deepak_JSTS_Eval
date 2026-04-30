abstract class Deliverystaff{
     getSalary():void{
        salary:200;
    }
    getrole():void{
        console.log("staff");
        
    }
}
class Deliveryagent extends Deliverystaff{
    getSalary(): {
        
        console.log("salary recieved");
        
    }
    getrole(): string {
        throw new Error("Method not implemented.");
    }
   
   
    
}
class Manager extends Deliverystaff{
    getSalary(): {
        salary: 200;
    } {
        throw new Error("Method not implemented.");
    }
    getrole(): string {
        throw new Error("Method not implemented.");
    }
    
}
const
