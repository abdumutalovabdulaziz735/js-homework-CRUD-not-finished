let clothes = [
  { id: 1, name: "Futbolka", price: 20, size: "M", color: "white" },
  { id: 2, name: "Kurtka", price: 150, size: "L", color: "black" },
  { id: 3, name: "Shtanlar", price: 60, size: "S", color: "gray" },
  { id: 4, name: "Krossovka", price: 120, size: "M", color: "white" },
  { id: 5, name: "Shapka", price: 15, size: "S", color: "black" },
];

let shirt = (id1, id4) => {
  const ur = clothes.filter((value) => value.color == "white");
  ur.sort((a, b) => b.price - a.price);
  return ur.map((value) => {
    if (value.id == id1) {
      return { ...value, name: `description: ${value.name},narxi: $${value.price}, short ${value.size}-${value.color} || `};
    } 
    if (value.id == id4) {
      return { ...value, name: `description: ${value.name},narxi: $${value.price}, short ${value.size}-${value.color} || `};
    } 

  });
};

console.log(shirt(1,4));





