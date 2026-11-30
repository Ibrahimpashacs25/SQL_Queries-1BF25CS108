// LAB 9 - RESTAURANT DATABASE
// Run in mongosh. Uses RestaurantDB and the Restaurants collection.

use RestaurantDB;

db.Restaurants.insertMany([
  {restaurant_id: 1, name: "Ocean Delight", town: "Downtown", cuisine: "Seafood", score: 8, address: {building: "55", street: "Ocean Road", zipcode: "10025"}},
  {restaurant_id: 2, name: "Pizza Corner", town: "Midtown", cuisine: "Italian", score: 9, address: {building: "78", street: "Grand Street", zipcode: "10451"}},
  {restaurant_id: 3, name: "Burger House", town: "Uptown", cuisine: "American", score: 6, address: {building: "34", street: "Wall Street", zipcode: "10005"}},
  {restaurant_id: 4, name: "Spice Garden", town: "Downtown", cuisine: "Indian", score: 12, address: {building: "12", street: "Park Road", zipcode: "11001"}},
  {restaurant_id: 5, name: "Sushi World", town: "Midtown", cuisine: "Japanese", score: 7, address: {building: "20", street: "Lake Street", zipcode: "10018"}},
  {restaurant_id: 6, name: "Taco Point", town: "Westside", cuisine: "Mexican", score: 10, address: {building: "44", street: "Hill Road", zipcode: "10110"}},
  {restaurant_id: 7, name: "Green Bowl", town: "Uptown", cuisine: "Healthy", score: 5, address: {building: "19", street: "Main Road", zipcode: "10220"}},
  {restaurant_id: 8, name: "Cafe Aroma", town: "Midtown", cuisine: "Cafe", score: 8, address: {building: "63", street: "Market Street", zipcode: "10330"}},
  {restaurant_id: 9, name: "Dragon Wok", town: "Eastside", cuisine: "Chinese", score: 11, address: {building: "88", street: "River Road", zipcode: "10550"}},
  {restaurant_id: 10, name: "Sweet Treats", town: "Downtown", cuisine: "Dessert", score: 4, address: {building: "27", street: "Garden Street", zipcode: "10660"}}
]);

// Q1: Display all restaurant documents
db.Restaurants.find();

// Q2: Sort restaurant names in descending order
db.Restaurants.find({}, {name: 1, _id: 0}).sort({name: -1});

// Q3: Project restaurant ID, name, town and cuisine for score <= 10
db.Restaurants.find(
  {score: {$lte: 10}},
  {restaurant_id: 1, name: 1, town: 1, cuisine: 1, _id: 0}
);

// Q4: Average score per restaurant (grouped by restaurant name)
db.Restaurants.aggregate([
  {$group: {_id: "$name", averageScore: {$avg: "$score"}}}
]);

// Q5: Find name and address where zipcode starts with 10
db.Restaurants.find(
  {"address.zipcode": /^10/},
  {name: 1, address: 1, _id: 0}
);
