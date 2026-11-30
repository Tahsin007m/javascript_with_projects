const students = [
    { name: "Tahsin", age: 22, department: "CSE", cgpa: 3.75, credits: 90 },
    { name: "Rahim", age: 23, department: "EEE", cgpa: 3.50, credits: 100 },
    { name: "Karim", age: 21, department: "CSE", cgpa: 3.90, credits: 85 },
    { name: "Sakib", age: 22, department: "BBA", cgpa: 3.60, credits: 110 },
    { name: "Nabil", age: 24, department: "CSE", cgpa: 3.85, credits: 95 },
    { name: "Fahim", age: 21, department: "EEE", cgpa: 3.90, credits: 90 },
    { name: "Rafi", age: 23, department: "CSE", cgpa: 3.50, credits: 105 }
];

const descending = [...students].sort((a, b) => b.cgpa - a.cgpa);

const ascending = [...students].sort((a, b) => a.cgpa - b.cgpa);


students.sort((a, b) => {

    if (a.cgpa == b.cgpa) {
        return a.name.localeCompare(b.name);
    }

    return b.cgpa - a.cgpa;

});

const ascending_credits = [...students].sort((a, b) => b.credits - a.credits);

students.sort((a, b) => {

    if (a.department === b.department) {
        return b.cgpa - a.cgpa
    }

    return a.department.localeCompare(b.department);

});

students.sort((a, b)=>{
    return b.cgpa - a.cgpa;
});

const top_three = students.slice(0, 3);
console.log(top_three);
