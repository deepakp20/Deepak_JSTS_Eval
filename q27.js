function orderdelivery(status) {
    return new Promise((resolve, reject) => {
        if (status) {
            resolve("devlivery seccessfully");
        }else{
            reject("not delivered");
        }
    });
}orderdelivery(true)
    .then((result) => {
        console.log(result);
        
        
    }).catch((err) => {
        console.log(err);
        
        
    });
