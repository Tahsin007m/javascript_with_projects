// Promise = An Object that manages asynchronous operations.
//           Wrap a Promise Object around {asynchronous code}
//           "I promise to return a value"
//           PENDING -> RESOLVED OR REJECTED
//           new Promise(resolve, reject) => {asynchronous code}

// DO THESE CHORES IN ORDER

// 1. WALK THE DOG
// 2. CLEAN THE KITCHEN
// 3. TAKE OUT THE TRASH

function walkDog(){

    return new Promise((resolve, reject)=>{
        setTimeout(()=>{

            const dogwalked = true;
            if(dogwalked){
                resolve("You walked the dog");
            }
            else{
                reject("You didn't walk the dog");
            }

        }, 1500);
    });
}

function cleanKitchen(){

    return new Promise((resolve, reject)=>{
        setTimeout(()=>{

            const cleanedKitchen = true;
            if(cleanKitchen){
                resolve("You cleaned the kitchen");
            }
            else{
                reject("You didn't clean the kitchen");
            }
        }, 2000);
    })
}

function takeOutTrash(){

    return new Promise((resolve, reject)=>{
        setTimeout(()=>{

            const tookouttrash = false;
            if(tookouttrash){
                resolve("You took out the trash");
            }
            else{
                reject("You didn't took out the trash!");
            }
          }, 500);
    })
}

walkDog().then( value => {console.log(value); return cleanKitchen()})
         .then( value => {console.log(value); return takeOutTrash()})
         .then( value => {console.log(value); return takeOutTrash()})
         .catch(error => console.error(error));

