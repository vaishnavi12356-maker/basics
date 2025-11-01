// console.log(1);
// setTimeout(() => {
//     console.log(2);
    
// }, 2000);

// console.log(3);


// let promise = new Promise((resolve,reject)=>{
//     let datafound =false;
//     if (datafound) {
//         resolve("Data found loded successfully")
//     } else {
//         reject("Failed to load data.")
//     }
// });

// promise.
// then((message)=>{
//     console.log(message);
    
// })
// .catch((error)=>{
//     console.log(error);
// })


let promise = new Promise((resolve,reject)=>{
    let data = true;
    if(data){
        resolve("Data found here !")
    }
    else{
        reject("Data not found here! Sorry")
    }
});

async function checkPizza() {
    try {
        let result = await promise;
        console.log(result);
        
    } catch (error) {
        console.log(error);
        
    }
}
checkPizza()
// promise.then((message)=>{
//     console.log(message);
    
// }).catch((error)=>{
//     console.log(error);
    
// })
// ✅ What is a Promise?
// A Promise is a JavaScript object that represents the eventual result (or failure) of an asynchronous operation. It’s like saying:

// “I promise to return a result later — either success ✅ or failure ❌.”