

let employees = [
    
 {name:"Ravi", salary:25000},
 {name:"Meena", salary:60000},
 {name:"Arun", salary:45000},
 {name:"Priya", salary:80000},
 {name:"John", salary:30000}
];

// Salary greater than 40000

let highsalary1 = employees.filter(function(emp){
    return emp.salary > 40000;
});

console.log(highsalary1);

// First employee salary above 70000


let highsalary2 = employees.find(function(emp){
    return emp.salary > 70000;
});

console.log(highsalary2);

// Total salary

let total = employees.reduce(function(sum, emp){
    return sum + emp.salary;
},0);

console.log(total);

// Any salary below 20000

let result3 = employees.some(function(emp){
    return emp.salary < 20000;
});

console.log(result3);

// All salaries above 20000

let result4 = employees.every(function(emp){
    return emp.salary > 20000;
});

console.log(result4);

//e-commerse

let products = ["laptop","mobile","tablet","smartwatch","mobile"];

console.log(products.includes("tablet"));

console.log(products.indexOf("mobile"));

console.log(products.lastIndexOf("mobile"));

console.log(products.includes("camera"));

//username formate

let username = "   ajithkumar   ";

let cleanName = username.trim();
console.log(cleanName);

console.log(cleanName.toUpperCase());

console.log(cleanName.toLowerCase());

console.log(cleanName.slice(0,6));

//game processing

let games = ["cricket","football","hockey","tennis"];

games.forEach(function(game){
    console.log(game);
});

let newGames = games.map(function(game){
    return "Game : " + game;
});

console.log(newGames);

//assending and desending

let marks = [45,90,23,67,88,12];

let ascending = marks.slice().sort(function(a,b){
    return a - b;
});
console.log(ascending);

let descending = marks.slice().sort(function(a,b){
    return b - a;
});
console.log(descending);

let reversed = marks.slice().reverse();
console.log(reversed);

//report generator

let salaries = [10000,20000,30000,40000];

let totalSalary = salaries.reduce(function(sum,value){
    return sum + value;
},0);

console.log(totalSalary);

let averageSalary = totalSalary / salaries.length;
console.log(averageSalary);

// url processer

let url = "www-stackly-com";

let website = url.split("-");

console.log(website);

//role modifier

let role = "python developer";

let newRole = role.replace("python","javascript");
console.log(newRole);

console.log(role.startsWith("python"));

console.log(role.endsWith("developer"));

//nested arry
let data = [1,2,[3,4,[5,6]]];

let result = data.flat(2);

console.log(result);

//Slice
let sports = ["cricket","football","tennis","hockey","golf"];

let result1 = sports.slice(1,3);
console.log(result1);

let result2 = sports.slice(0,3);
console.log(result2);