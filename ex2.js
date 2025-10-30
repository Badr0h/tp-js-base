function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
  }
  console.log(a);
  console.log(b); // Pourquoi erreur ?

}
testScope();


// car let est visible et peut etre utiliser que dans le bloc ou elle est declare
