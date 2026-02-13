const restaurants = [];

const rest_name = [
  "Spice Garden",
  "Dragon Wok",
  "Pizza Hub",
  "Green Bowl",
  "Royal Tandoor",
  "Sea Breeze",
  "BBQ Nation",
  "Cafe Aroma",
  "Sushi Zen",
  "Burger House",
  "Tandoori Tales",
  "Urban Biryani",
  "Pasta Point",
  "Curry Leaf",
  "Grill & Chill",
  "Veggie Delight",
  "Chaat Junction",
  "Steak House",
  "Noodle Nest",
  "Breakfast Story"
];

const food_type = [
  "Indian",
  "Chinese",
  "Italian",
  "Mexican",
  "Japanese",
  "Thai",
  "Mughlai",
  "American",
  "Mediterranean",
  "Vegan"
];

const dehradunLocations = [
  "Rajpur Road",
  "Clock Tower",
  "Prem Nagar",
  "Clement Town",
  "Jakhan",
  "Ballupur",
  "Araghar",
  "Vasant Vihar",
  "Patel Nagar",
  "Saharanpur Road"
];

 
for(let i=0;i<100;i++)
{

  const obj ={};
  obj["Image"] = ["First","second","third","fourth","fifth","sixth","seventh","Eigth","nine","tenth"][Math.floor(Math.random()*10)];
  obj["Name"] = rest_name[Math.floor(Math.random()*20)];
  obj['rating'] = Math.floor(Math.random()*5+1);
  obj['food_type'] = food_type[Math.floor(Math.random()*10)]
  obj["price_for_two"] = Math.floor(Math.random()*2401+100);
  obj['location'] = dehradunLocations[Math.floor(Math.random()*10)];
  obj['distance'] = (Math.random()*10+1).toFixed(1);
  obj['offer'] = Math.floor(Math.random()*30);
  obj['alcohol'] = Math.random() > 0.7;
  obj['restaurant_open_time'] = Math.floor(Math.random()*24);
  obj['restaurant_close_time'] = (obj['restaurant_open_time']+12)%24;

  restaurants.push(obj);
}

const jsonData = JSON.stringify(restaurants, null, 2);
const fs = require('fs');

fs.writeFileSync("locations.json", jsonData);

console.log("✅ JSON file created: locations.json");