

const produits = [
  { nom: "panini", prix: 15, expireLe: "2023-12-01" },
  { nom: "pizza", prix: 30, expireLe: "2027-01-01" },
  { nom: "kebab", prix: 25, expireLe: "2026-02-15" },
];

const aujourdHui = new Date();


const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
const total = valides.reduce((s, p) => s + p.prix, 0);

console.log("Produits valides :", valides);
console.log("Total :", total, "DH");
