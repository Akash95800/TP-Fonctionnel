// -----------------------------------------------------
// PARTIE 1 — FONCTIONS PURES ET IMPURES
// -----------------------------------------------------

let counter = 0;

// Fonction pure
function add(a: number, b: number): number {
  return a + b;
}

// Fonction impure
function increment(): number {
  counter++;
  return counter;
}

console.log("add(2,3) =", add(2, 3));
console.log("increment =", increment());
console.log("increment =", increment());

// -----------------------------------------------------
// PARTIE 2 — IMMUTABILITÉ
// -----------------------------------------------------

const student = { name: "Léo", grade: 14 };

function updateGrade(student: any, newGrade: number) {
  return { ...student, grade: newGrade };
}

const updatedStudent = updateGrade(student, 18);

console.log("original student =", student);
console.log("updated student =", updatedStudent);

// -----------------------------------------------------
// PARTIE 3 — FONCTION D’ORDRE SUPÉRIEUR
// -----------------------------------------------------

function applyNTimes(
  f: (x: number) => number,
  n: number,
  x: number
): number {
  let result = x;
  for (let i = 0; i < n; i++) {
    result = f(result);
  }
  return result;
}

const double = (x: number) => x * 2;

console.log("applyNTimes(double, 3, 1) =", applyNTimes(double, 3, 1));

// -----------------------------------------------------
// PARTIE 4 — MAP, FILTER, REDUCE
// -----------------------------------------------------

const numbers = [1, 2, 3, 4, 5, 6];

// 4.1 — une seule ligne
const result = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * 2)
  .reduce((a, b) => a + b, 0);

console.log("Résultat 4.1 =", result); // 24

// 4.2 — sum / average / product
const sum = (arr: number[]) => arr.reduce((a, b) => a + b, 0);

const average = (arr: number[]) => sum(arr) / arr.length;

const product = (arr: number[]) => arr.reduce((a, b) => a * b, 1);

console.log("sum =", sum(numbers));
console.log("average =", average(numbers));
console.log("product =", product(numbers));

// -----------------------------------------------------
// PARTIE 5 — AUTRES FONCTIONS DE LISTE
// -----------------------------------------------------

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

// 5.1 — find
const firstAdult = users.find(u => u.age >= 18);
console.log("Premier majeur =", firstAdult);

// 5.2 — some / every
const hasMinor = users.some(u => u.age < 18);
const allAbove10 = users.every(u => u.age > 10);

console.log("Au moins un mineur =", hasMinor);
console.log("Tous ont plus de 10 ans =", allAbove10);

// 5.3 — includes
const names = users.map(u => u.name);

console.log("Alice présent =", names.includes("Alice"));
console.log("Eve présent =", names.includes("Eve"));

// 5.4 — flatMap
const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

const hobbies = usersWithHobbies.flatMap(u => u.hobbies);
console.log("Tous les hobbies =", hobbies);

// 5.5 — sort + slice
const youngestTwo = [...users]
  .sort((a, b) => a.age - b.age)
  .slice(0, 2);

console.log("Les 2 plus jeunes =", youngestTwo);

// -----------------------------------------------------
// BONUS — CAS CONCRET COMPLET
// -----------------------------------------------------

type User = { name: string; age: number; country: string };

const data: User[] = [
  { name: "Alice", age: 25, country: "France" },
  { name: "Bob", age: 15, country: "France" },
  { name: "Charlie", age: 30, country: "Spain" },
  { name: "Diana", age: 22, country: "France" },
];

// 1. Adultes français
const frenchAdults = data.filter(
  u => u.country === "France" && u.age >= 18
);

// 2. Noms
const frenchAdultNames = frenchAdults.map(u => u.name);

// 3. Tri par âge décroissant
const sortedDesc = [...frenchAdults].sort((a, b) => b.age - a.age);

// 4. Moyenne d’âge
const averageAge =
  frenchAdults.reduce((acc, u) => acc + u.age, 0) /
  frenchAdults.length;

console.log("Adultes FR =", frenchAdults);
console.log("Noms =", frenchAdultNames);
console.log("Triés par âge décroissant =", sortedDesc);
console.log("Moyenne d’âge =", averageAge);
