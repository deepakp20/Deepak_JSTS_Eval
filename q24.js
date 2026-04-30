const arr=[20,50,80,60]
// const adddelivery =  arr.map((arr,charges)=>{
// arr=arr+=charges;
// })
// adddelivery(arr);


// const findvalue = arr.filter((arr)=>{
//     arr=arr>60;
// })
// findvalue(arr);


const total = arr.reduce((tot,arr)=>{
     tot+=arr;
})
total(arr)