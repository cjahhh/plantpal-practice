console.log("PlantPal is growing!");

const plants = ["Monstera", "Snake Plant", "Pothos"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
];

// The AI used > so it picked the wet plants. I changed it to < so it picks plants with moisture below 30, which are the dry ones that need water.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));

const moreReadings = [
  { name: "Cactus", moisture: 10 },
  { name: "Fern", moisture: 30 },
  { name: "Peace Lily", moisture: 55 },
];

// Fern has moisture exactly 30. It should not need water yet because 30 is not below 30. I think 30 is the edge so the soil is still okay.
console.log("Water these too:", needsWater(moreReadings).map((p) => p.name));