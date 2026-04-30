const arr = [20,30,50,80]
const calculatebill = arr.reduce((tot,arr)=> {
    arr=tot+=arr;
})
calculatebill(arr);