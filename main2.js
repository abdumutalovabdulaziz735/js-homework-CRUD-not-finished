let students = [
  { id: 1, name: "Ali", group: "A", scores: [80, 75, 90], active: true },
  { id: 2, name: "Vali", group: "B", scores: [60, 65, 70], active: false },
  { id: 3, name: "Sami", group: "A", scores: [90, 95, 100], active: true },
  { id: 4, name: "Lola", group: "B", scores: [85, 80, 75], active: true },
  { id: 5, name: "Nodir", group: "C", scores: [40, 55, 60], active: false },
];



let rock = () => {
  return students.map((value) => {
    let overall = value.scores.reduce((sum, all) => sum + all, 0);
    let pull = overall / value.scores.length;
    return {
      name: value.name,
      average: pull.toFixed(1),
    };
  });
};
console.log(rock());
