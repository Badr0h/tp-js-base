const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();
person.sayHelloArrow();

//dans une fonction normal non fleche le this il est visible meme en dehors du bloc
// dans une fonction fleche le this il est present que dans le bloc car c est l objet global
