//ex5

const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log(fruits);


//ex6
const nums = [1, 2, 3, 4, 5];


console.log(nums.map(n => n * 2));

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0));

// Calcule la somme totale
console.log(nums.reduce((sum, n) => sum + n, 0));



//ex7


console.log(nums.find(n => n > 3));
console.log(nums.some(n => n < 0));
console.log(nums.every(n => n > 0));
