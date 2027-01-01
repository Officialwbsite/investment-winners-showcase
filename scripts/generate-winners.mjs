import { mkdir, writeFile } from "node:fs/promises";

const firstNames = [
  "Aiden", "Amelia", "Andre", "Anika", "Ariana", "Arthur", "Autumn", "Beckett",
  "Bianca", "Blake", "Camila", "Carter", "Celeste", "Damon", "Daphne", "Elliot",
  "Emery", "Estelle", "Felix", "Freya", "Gavin", "Gia", "Hannah", "Isaac",
  "Jada", "Jasper", "Jordan", "Juliet", "Kai", "Keira", "Landon", "Leona",
  "Luca", "Maren", "Miles", "Nadia", "Noah", "Olive", "Owen", "Robert"
];

const lastNames = [
  "Abbott", "Baldwin", "Barker", "Baxter", "Bliven", "Bowen", "Bradley", "Calder",
  "Carver", "Chen", "Cortez", "Dalton", "Delaney", "Ellis", "Foster", "Gallagher",
  "Garcia", "Hale", "Hayes", "Irwin", "Keller", "Kim", "Larsen", "Monroe", "Nolan",
  "Patel", "Quinn", "Reed", "Sullivan", "Thompson"
];

const places = [
  ["Alabama", ["Birmingham", "Montgomery", "Mobile"]],
  ["Alaska", ["Anchorage", "Fairbanks", "Juneau"]],
  ["Arizona", ["Phoenix", "Tucson", "Mesa"]],
  ["Arkansas", ["Little Rock", "Fayetteville", "Fort Smith"]],
  ["California", ["San Diego", "Sacramento", "Oakland"]],
  ["Colorado", ["Denver", "Boulder", "Fort Collins"]],
  ["Connecticut", ["Hartford", "New Haven", "Stamford"]],
  ["Delaware", ["Wilmington", "Dover", "Newark"]],
  ["Florida", ["Tampa", "Orlando", "Jacksonville"]],
  ["Georgia", ["Atlanta", "Savannah", "Athens"]],
  ["Hawaii", ["Honolulu", "Hilo", "Kailua"]],
  ["Idaho", ["Boise", "Idaho Falls", "Meridian"]],
  ["Illinois", ["Chicago", "Springfield", "Evanston"]],
  ["Indiana", ["Indianapolis", "Fort Wayne", "Bloomington"]],
  ["Iowa", ["Des Moines", "Cedar Rapids", "Davenport"]],
  ["Kansas", ["Wichita", "Topeka", "Lawrence"]],
  ["Kentucky", ["Louisville", "Lexington", "Bowling Green"]],
  ["Louisiana", ["New Orleans", "Baton Rouge", "Lafayette"]],
  ["Maine", ["Portland", "Augusta", "Bangor"]],
  ["Maryland", ["Baltimore", "Annapolis", "Frederick"]],
  ["Massachusetts", ["Boston", "Worcester", "Cambridge"]],
  ["Michigan", ["Detroit", "Ann Arbor", "Grand Rapids"]],
  ["Minnesota", ["Minneapolis", "Duluth", "Rochester"]],
  ["Mississippi", ["Jackson", "Oxford", "Gulfport"]],
  ["Missouri", ["Kansas City", "St. Louis", "Columbia"]],
  ["Montana", ["Billings", "Bozeman", "Missoula"]],
  ["Nebraska", ["Omaha", "Lincoln", "Kearney"]],
  ["Nevada", ["Las Vegas", "Reno", "Henderson"]],
  ["New Hampshire", ["Manchester", "Concord", "Portsmouth"]],
  ["New Jersey", ["Newark", "Jersey City", "Princeton"]],
  ["New Mexico", ["Albuquerque", "Santa Fe", "Las Cruces"]],
  ["New York", ["New York", "Buffalo", "Albany"]],
  ["North Carolina", ["Charlotte", "Raleigh", "Asheville"]],
  ["North Dakota", ["Fargo", "Bismarck", "Grand Forks"]],
  ["Ohio", ["Columbus", "Cleveland", "Cincinnati"]],
  ["Oklahoma", ["Oklahoma City", "Tulsa", "Norman"]],
  ["Oregon", ["Portland", "Salem", "Bend"]],
  ["Pennsylvania", ["Philadelphia", "Pittsburgh", "Harrisburg"]],
  ["Rhode Island", ["Providence", "Newport", "Warwick"]],
  ["South Carolina", ["Charleston", "Columbia", "Greenville"]],
  ["South Dakota", ["Sioux Falls", "Rapid City", "Pierre"]],
  ["Tennessee", ["Nashville", "Memphis", "Knoxville"]],
  ["Texas", ["Austin", "Dallas", "Houston"]],
  ["Utah", ["Salt Lake City", "Provo", "Park City"]],
  ["Vermont", ["Burlington", "Montpelier", "Rutland"]],
  ["Virginia", ["Richmond", "Norfolk", "Charlottesville"]],
  ["Washington", ["Seattle", "Spokane", "Tacoma"]],
  ["West Virginia", ["Charleston", "Morgantown", "Huntington"]],
  ["Wisconsin", ["Milwaukee", "Madison", "Green Bay"]],
  ["Wyoming", ["Cheyenne", "Casper", "Jackson"]]
];

const vehicleNames = [
  "premium pickup", "electric crossover", "grand touring sedan", "adventure SUV",
  "luxury hybrid", "sport utility vehicle", "full-size truck", "electric roadster"
];
const themes = [
  "a fresh start", "open-road possibility", "creative ambition", "a bright next chapter",
  "everyday adventure", "a bold new direction", "a little extra freedom", "future plans"
];

const namePool = [];
for (const firstName of firstNames) {
  for (const lastName of lastNames) {
    if (firstName === "Robert" && lastName === "Bliven") continue;
    namePool.push({ firstName, lastName });
  }
}
namePool.splice(5, 0, { firstName: "Robert", lastName: "Bliven" });

const winners = namePool.slice(0, 1000).map(({ firstName, lastName }, index) => {
  const placeIndex = (index * 17 + 3) % places.length;
  const [state, cities] = places[placeIndex];
  const city = cities[(index * 7 + 1) % cities.length];
  const featured = firstName === "Robert" && lastName === "Bliven";
  let category = ["cash", "vehicle", "combined"][index % 3];
  if (featured) category = "combined";

  let cashAmount = 0;
  let vehicleValue = 0;
  let vehicle = "";
  let totalValue;
  let description;
  if (featured) {
    cashAmount = 110000;
    vehicleValue = 75000;
    vehicle = "brand-new full-size truck";
    totalValue = cashAmount + vehicleValue;
    description = "A brand-new truck paired with $110,000 in cash. Fictional demonstration award only.";
  } else if (category === "cash") {
    totalValue = 50000 + ((index * 35791) % 2950001);
    cashAmount = totalValue;
    description = `A fictional cash award for ${firstName} ${lastName}, imagined for ${themes[index % themes.length]} in ${city}.`;
  } else if (category === "vehicle") {
    vehicleValue = 50000 + ((index * 14983) % 450001);
    totalValue = vehicleValue;
    vehicle = vehicleNames[index % vehicleNames.length];
    description = `A fictional ${vehicle} award for ${firstName} ${lastName}, a sample of ${themes[index % themes.length]} in ${city}.`;
  } else {
    cashAmount = 25000 + ((index * 8123) % 250001);
    vehicleValue = 75000 + ((index * 20117) % 875001);
    totalValue = Math.min(3000000, cashAmount + vehicleValue);
    vehicle = vehicleNames[index % vehicleNames.length];
    description = `A fictional ${vehicle} and cash combination for ${firstName} ${lastName}, inspired by ${themes[index % themes.length]} in ${city}.`;
  }

  const categoryLabel = {
    cash: "Cash award",
    vehicle: "Vehicle award",
    combined: "Cash + vehicle"
  }[category];

  return {
    id: index + 1,
    name: `${firstName} ${lastName}`,
    firstName,
    lastName,
    initials: `${firstName[0]}${lastName[0]}`,
    city,
    state,
    category,
    categoryLabel,
    totalValue,
    cashAmount,
    vehicleValue,
    vehicle,
    description,
    featured,
    design: index + 1,
    fictional: true
  };
});

if (winners.length !== 1000 || new Set(winners.map((winner) => winner.name)).size !== 1000) {
  throw new Error("Generated data must contain 1,000 unique fictional profiles.");
}
if (winners[5]?.name !== "Robert Bliven" || winners[5]?.cashAmount !== 110000 || !winners[5]?.vehicle.includes("truck")) {
  throw new Error("Robert Bliven's fictional sample award must appear within the first six profiles.");
}
if (winners.some(({ totalValue, fictional }) => !fictional || totalValue < 50000 || totalValue > 3000000)) {
  throw new Error("Each sample must be marked fictional and have a total value from $50,000 to $3,000,000.");
}
if (new Set(winners.map((winner) => winner.description)).size !== 1000) {
  throw new Error("Each fictional sample needs a unique prize description.");
}

await mkdir(new URL("../data/", import.meta.url), { recursive: true });
await writeFile(new URL("../data/winners.json", import.meta.url), `${JSON.stringify(winners, null, 2)}\n`);
console.log(`Generated ${winners.length} fictional profiles in data/winners.json.`);
