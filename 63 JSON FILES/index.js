// JSON = (Javascript Object Notation) data-interchange format
//        Used for exchanging data between a server and a web application
//        JSON files {key:value} OR [value1, value2, value3]

//        JSON.stringify() = converts a JS objecct to a JSON string.
//        JSON.parses() = converts a JS string to a JS object.

const names = ["Tahsin", "Goku", "Vegeta", "Broly"];
const jsonstring1 = JSON.stringify(names);

const person = {
    "names": "Tahsin",
    "age": 23,
    "IsEmployed": true,
    "Hobbies": ["Sleeping", "Gaming", "Eating"]
};
const jsonstring2 = JSON.stringify(person);

const people = [{
    "names": "Tahsin",
    "age": 23,
    "IsEmployed": true
},
{
    "names": "Goku",
    "age": 43,
    "IsEmployed": false
},
{
    "names": "Vegeta",
    "age": 48,
    "IsEmployed": true
}];
const jsonstring3 = JSON.stringify(people);

console.log(names);
console.log(jsonstring1);
console.log(person);
console.log(jsonstring2);
console.log(people);
console.log(jsonstring3);

const parsedNames = JSON.parse(jsonstring1);
console.log(parsedNames);
const parsedPerson = JSON.parse(jsonstring2);
console.log(parsedPerson);
const parsedPeople = JSON.parse(jsonstring3);
console.log(parsedPeople);

fetch("person.json")
    .then(response=> response.json())
    .then(value=>console.log(value));

fetch("people.json")
    .then(response => response.json())
    .then(values => values.forEach(value => console.log(value)));

