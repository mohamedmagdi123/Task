let user = {
    name: "Mohamed",
    age: 21
};

user.age = 22;
user.city = "Alex";

console.log(user.name);
console.log(user["age"]);

user.address = {
    city: "Alex",
    country: "Egypt"
};

console.log(user.address.city);

user.greet = function () {
    return `Hello, my name is ${this.name} and I'm ${this.age} years old`;
};

console.log(user.greet());

let jsonString = JSON.stringify(user);
console.log(jsonString);
console.log(typeof jsonString);

let parsedUser = JSON.parse(jsonString);
console.log(parsedUser.name);
console.log(typeof parsedUser);

let users = [
    {
        name: "Mohamed",
        age: 22,
        city: "Alex"
    },
    {
        name: "Hani",
        age: 20,
        city: "Cairo"
    },
    {
        name: "Amira",
        age: 18,
        city: "Aswan"
    }
];

users.forEach((u) => {
    console.log(`${u.name} is ${u.age} years old`);
});

let names = users.map((u) => u.name);
console.log(names);

let adults = users.filter((u) => u.age >= 21);
console.log(adults);