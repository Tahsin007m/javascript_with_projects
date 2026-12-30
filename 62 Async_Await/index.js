// Async/Await -> Async = makes a function return a promise
//                Await = makes an async function wait for a promise

//                Allows yoo write asynchronouse code in a synchronous manner
//                Async doesn't have resolve or reject parameters
//                Everything after Await is placed in an event queue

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

            const tookouttrash = true;
            if(tookouttrash){
                resolve("You took out the trash");
            }
            else{
                reject("You didn't took out the trash!");
            }
          }, 500);
    })
}

async function dochores(){
   try{
    const walkresult = await walkDog();
    console.log(walkresult);

    const cleanresult = await cleanKitchen();
    console.log(cleanresult);

    const trashresult = await takeOutTrash();
    console.log(trashresult);
    console.log("All tasks completed");
   }
   catch(error){
    console.error(error);
   }
}

dochores();