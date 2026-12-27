// .reduce() = reduce the elements of an array to a single value

/*const prices = [6.99, 10.99, 15.99, 99.99];
const total = prices.reduce(sum);
console.log(`${total.toFixed(2)}`);

function sum(accumulator, element)
{
    return accumulator + element;
}*/

/*
function can hold 4 parameters
accumulator = the result that is being built up
current value = the element that is being processed
index and array are optional
*/

// CART TOTAL WITH TAX

const prices = [100, 250, 150, 500];

const total = prices.reduce(sum, 0);

const finalPrice = (total + total*(10/100));

function sum(add, element)
{
    return  add + element;
}

console.log(`Your total price with 10% added tax is: ${finalPrice}`); // 1100


// COUNT PASS AND FAIL

const marks = [45, 80, 33, 92, 28, 60];
// Count passes and fails in a single object
const results = marks.reduce((accumulator, marks) => {
    // Here "marks" is one student's mark, not the whole array
    if(marks>=40){          
        accumulator.pass++;
    }
    else{                   
        accumulator.fail++;
    }
    return accumulator;     // pass the updated counts to the next step
},{pass:0, fail:0});        // initial counts

console.log(results);       // { pass: 4, fail: 2 }
