// src/js/objects.js

// Object Creation
const person = {
name: "Ankita",
age: 24,
profession: "Designer"
};

console.log(person.name); // Ankita
console.log(person["profession"]); // Designer

// Adding new property
person.location = "India";

// Removing property
delete person.age;

// Iterating properties with for...in
for (let key in person) {
console.log(`${key}: ${person[key]}`);
}

// Using Object.keys, values, entries
console.log(Object.keys(person));   // ["name", "profession", "location"]
console.log(Object.values(person)); // ["Ankita", "Designer", "India"]
console.log(Object.entries(person));
// [["name", "Ankita"], ["profession", "Designer"], ["location", "India"]]

// Nested Objects
const student = {
name: "Rahul",
marks: {
    math: 90,
    science: 85
}
};
console.log(student.marks.math); // 90
