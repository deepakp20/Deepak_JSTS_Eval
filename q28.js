function orderinvoice(status) {
    return new Promise((resolve, reject) => {
        if (status) {
            resolve("invoice order");
        }else{
            reject("not available");
        }
    });
}async function display(status) {
    try {
        const data = await orderinvoice(status);
        if (data) {
            console.log(data);
            
        }
    } catch (error) {
        console.log(error);
        
        
    }
    
}
display(true)
