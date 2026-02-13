const restaurants = [
  {
    "Image": "tenth",
    "Name": "Pizza Hub",
    "rating": 3,
    "food_type": "Italian",
    "price_for_two": 830,
    "location": "Prem Nagar",
    "distance": "6.2",
    "offer": 5,
    "alcohol": false,
    "restaurant_open_time": 21,
    "restaurant_close_time": 9
  },
  {
    "Image": "nine",
    "Name": "Spice Garden",
    "rating": 3,
    "food_type": "Vegan",
    "price_for_two": 2289,
    "location": "Clement Town",
    "distance": "9.9",
    "offer": 14,
    "alcohol": false,
    "restaurant_open_time": 10,
    "restaurant_close_time": 22
  },
  {
    "Image": "nine",
    "Name": "Burger House",
    "rating": 1,
    "food_type": "Indian",
    "price_for_two": 1330,
    "location": "Prem Nagar",
    "distance": "7.0",
    "offer": 19,
    "alcohol": false,
    "restaurant_open_time": 0,
    "restaurant_close_time": 12
  },
  {
    "Image": "nine",
    "Name": "Dragon Wok",
    "rating": 2,
    "food_type": "Mediterranean",
    "price_for_two": 1150,
    "location": "Vasant Vihar",
    "distance": "8.0",
    "offer": 18,
    "alcohol": true,
    "restaurant_open_time": 1,
    "restaurant_close_time": 13
  },
  {
    "Image": "second",
    "Name": "Chaat Junction",
    "rating": 5,
    "food_type": "Vegan",
    "price_for_two": 1348,
    "location": "Prem Nagar",
    "distance": "4.6",
    "offer": 28,
    "alcohol": false,
    "restaurant_open_time": 2,
    "restaurant_close_time": 14
  },
  {
    "Image": "second",
    "Name": "Noodle Nest",
    "rating": 5,
    "food_type": "Chinese",
    "price_for_two": 640,
    "location": "Jakhan",
    "distance": "10.2",
    "offer": 18,
    "alcohol": true,
    "restaurant_open_time": 0,
    "restaurant_close_time": 12
  },
  {
    "Image": "First",
    "Name": "Sushi Zen",
    "rating": 5,
    "food_type": "Indian",
    "price_for_two": 2140,
    "location": "Araghar",
    "distance": "5.8",
    "offer": 27,
    "alcohol": false,
    "restaurant_open_time": 20,
    "restaurant_close_time": 8
  },
  {
    "Image": "third",
    "Name": "Chaat Junction",
    "rating": 5,
    "food_type": "Chinese",
    "price_for_two": 921,
    "location": "Araghar",
    "distance": "10.9",
    "offer": 3,
    "alcohol": false,
    "restaurant_open_time": 22,
    "restaurant_close_time": 10
  },
  {
    "Image": "sixth",
    "Name": "Sushi Zen",
    "rating": 2,
    "food_type": "Mughlai",
    "price_for_two": 2072,
    "location": "Araghar",
    "distance": "7.5",
    "offer": 8,
    "alcohol": false,
    "restaurant_open_time": 3,
    "restaurant_close_time": 15
  },
  {
    "Image": "fifth",
    "Name": "Chaat Junction",
    "rating": 1,
    "food_type": "Chinese",
    "price_for_two": 322,
    "location": "Vasant Vihar",
    "distance": "6.4",
    "offer": 15,
    "alcohol": true,
    "restaurant_open_time": 11,
    "restaurant_close_time": 23
  },
  {
    "Image": "third",
    "Name": "Noodle Nest",
    "rating": 5,
    "food_type": "Vegan",
    "price_for_two": 1636,
    "location": "Patel Nagar",
    "distance": "5.0",
    "offer": 14,
    "alcohol": false,
    "restaurant_open_time": 9,
    "restaurant_close_time": 21
  },
  {
    "Image": "third",
    "Name": "BBQ Nation",
    "rating": 2,
    "food_type": "Thai",
    "price_for_two": 1785,
    "location": "Vasant Vihar",
    "distance": "7.5",
    "offer": 7,
    "alcohol": false,
    "restaurant_open_time": 10,
    "restaurant_close_time": 22
  },
  {
    "Image": "tenth",
    "Name": "Pasta Point",
    "rating": 3,
    "food_type": "Vegan",
    "price_for_two": 1414,
    "location": "Jakhan",
    "distance": "10.3",
    "offer": 7,
    "alcohol": true,
    "restaurant_open_time": 20,
    "restaurant_close_time": 8
  },
  {
    "Image": "tenth",
    "Name": "Noodle Nest",
    "rating": 2,
    "food_type": "Mediterranean",
    "price_for_two": 2100,
    "location": "Jakhan",
    "distance": "3.8",
    "offer": 2,
    "alcohol": false,
    "restaurant_open_time": 2,
    "restaurant_close_time": 14
  },
  {
    "Image": "Eigth",
    "Name": "Green Bowl",
    "rating": 2,
    "food_type": "Mexican",
    "price_for_two": 2376,
    "location": "Clock Tower",
    "distance": "4.5",
    "offer": 17,
    "alcohol": true,
    "restaurant_open_time": 14,
    "restaurant_close_time": 2
  },
  {
    "Image": "fourth",
    "Name": "Cafe Aroma",
    "rating": 1,
    "food_type": "Indian",
    "price_for_two": 1049,
    "location": "Prem Nagar",
    "distance": "7.0",
    "offer": 23,
    "alcohol": false,
    "restaurant_open_time": 20,
    "restaurant_close_time": 8
  },
  {
    "Image": "second",
    "Name": "Veggie Delight",
    "rating": 2,
    "food_type": "Mughlai",
    "price_for_two": 2431,
    "location": "Ballupur",
    "distance": "6.7",
    "offer": 5,
    "alcohol": false,
    "restaurant_open_time": 4,
    "restaurant_close_time": 16
  },
  {
    "Image": "sixth",
    "Name": "Spice Garden",
    "rating": 5,
    "food_type": "Thai",
    "price_for_two": 186,
    "location": "Patel Nagar",
    "distance": "8.9",
    "offer": 18,
    "alcohol": true,
    "restaurant_open_time": 18,
    "restaurant_close_time": 6
  },
  {
    "Image": "seventh",
    "Name": "Curry Leaf",
    "rating": 4,
    "food_type": "Mediterranean",
    "price_for_two": 2024,
    "location": "Jakhan",
    "distance": "3.4",
    "offer": 26,
    "alcohol": true,
    "restaurant_open_time": 4,
    "restaurant_close_time": 16
  },
  {
    "Image": "First",
    "Name": "Breakfast Story",
    "rating": 4,
    "food_type": "Thai",
    "price_for_two": 1969,
    "location": "Vasant Vihar",
    "distance": "2.9",
    "offer": 14,
    "alcohol": true,
    "restaurant_open_time": 10,
    "restaurant_close_time": 22
  },
  {
    "Image": "nine",
    "Name": "Cafe Aroma",
    "rating": 3,
    "food_type": "Italian",
    "price_for_two": 529,
    "location": "Araghar",
    "distance": "1.9",
    "offer": 5,
    "alcohol": false,
    "restaurant_open_time": 20,
    "restaurant_close_time": 8
  },
  {
    "Image": "seventh",
    "Name": "BBQ Nation",
    "rating": 5,
    "food_type": "Japanese",
    "price_for_two": 504,
    "location": "Prem Nagar",
    "distance": "3.7",
    "offer": 29,
    "alcohol": false,
    "restaurant_open_time": 13,
    "restaurant_close_time": 1
  },
  {
    "Image": "seventh",
    "Name": "Curry Leaf",
    "rating": 3,
    "food_type": "Mexican",
    "price_for_two": 2493,
    "location": "Clement Town",
    "distance": "10.9",
    "offer": 13,
    "alcohol": false,
    "restaurant_open_time": 19,
    "restaurant_close_time": 7
  },
  {
    "Image": "seventh",
    "Name": "Spice Garden",
    "rating": 5,
    "food_type": "Indian",
    "price_for_two": 1480,
    "location": "Prem Nagar",
    "distance": "6.9",
    "offer": 18,
    "alcohol": false,
    "restaurant_open_time": 22,
    "restaurant_close_time": 10
  },
  {
    "Image": "tenth",
    "Name": "Chaat Junction",
    "rating": 4,
    "food_type": "Indian",
    "price_for_two": 642,
    "location": "Patel Nagar",
    "distance": "8.7",
    "offer": 24,
    "alcohol": true,
    "restaurant_open_time": 18,
    "restaurant_close_time": 6
  },
  {
    "Image": "sixth",
    "Name": "Royal Tandoor",
    "rating": 1,
    "food_type": "American",
    "price_for_two": 1652,
    "location": "Clock Tower",
    "distance": "9.3",
    "offer": 23,
    "alcohol": false,
    "restaurant_open_time": 22,
    "restaurant_close_time": 10
  },
  {
    "Image": "nine",
    "Name": "BBQ Nation",
    "rating": 2,
    "food_type": "Indian",
    "price_for_two": 1103,
    "location": "Vasant Vihar",
    "distance": "8.6",
    "offer": 7,
    "alcohol": true,
    "restaurant_open_time": 16,
    "restaurant_close_time": 4
  },
  {
    "Image": "seventh",
    "Name": "Cafe Aroma",
    "rating": 4,
    "food_type": "American",
    "price_for_two": 1430,
    "location": "Saharanpur Road",
    "distance": "4.0",
    "offer": 19,
    "alcohol": false,
    "restaurant_open_time": 22,
    "restaurant_close_time": 10
  },
  {
    "Image": "tenth",
    "Name": "Urban Biryani",
    "rating": 4,
    "food_type": "American",
    "price_for_two": 2286,
    "location": "Vasant Vihar",
    "distance": "10.7",
    "offer": 22,
    "alcohol": false,
    "restaurant_open_time": 8,
    "restaurant_close_time": 20
  },
  {
    "Image": "First",
    "Name": "Grill & Chill",
    "rating": 3,
    "food_type": "Indian",
    "price_for_two": 2037,
    "location": "Clement Town",
    "distance": "7.6",
    "offer": 26,
    "alcohol": true,
    "restaurant_open_time": 10,
    "restaurant_close_time": 22
  },
  {
    "Image": "second",
    "Name": "Noodle Nest",
    "rating": 5,
    "food_type": "Indian",
    "price_for_two": 348,
    "location": "Patel Nagar",
    "distance": "4.4",
    "offer": 4,
    "alcohol": true,
    "restaurant_open_time": 5,
    "restaurant_close_time": 17
  },
  {
    "Image": "seventh",
    "Name": "Pasta Point",
    "rating": 3,
    "food_type": "Italian",
    "price_for_two": 262,
    "location": "Araghar",
    "distance": "4.6",
    "offer": 19,
    "alcohol": true,
    "restaurant_open_time": 12,
    "restaurant_close_time": 0
  },
  {
    "Image": "second",
    "Name": "Chaat Junction",
    "rating": 4,
    "food_type": "Mughlai",
    "price_for_two": 1205,
    "location": "Patel Nagar",
    "distance": "2.2",
    "offer": 8,
    "alcohol": true,
    "restaurant_open_time": 12,
    "restaurant_close_time": 0
  },
  {
    "Image": "sixth",
    "Name": "Noodle Nest",
    "rating": 4,
    "food_type": "Japanese",
    "price_for_two": 623,
    "location": "Clock Tower",
    "distance": "9.4",
    "offer": 4,
    "alcohol": false,
    "restaurant_open_time": 10,
    "restaurant_close_time": 22
  },
  {
    "Image": "sixth",
    "Name": "Noodle Nest",
    "rating": 3,
    "food_type": "American",
    "price_for_two": 1745,
    "location": "Clement Town",
    "distance": "9.7",
    "offer": 1,
    "alcohol": true,
    "restaurant_open_time": 12,
    "restaurant_close_time": 0
  },
  {
    "Image": "tenth",
    "Name": "Pizza Hub",
    "rating": 2,
    "food_type": "American",
    "price_for_two": 575,
    "location": "Saharanpur Road",
    "distance": "9.9",
    "offer": 29,
    "alcohol": true,
    "restaurant_open_time": 8,
    "restaurant_close_time": 20
  },
  {
    "Image": "seventh",
    "Name": "Veggie Delight",
    "rating": 4,
    "food_type": "Mediterranean",
    "price_for_two": 696,
    "location": "Patel Nagar",
    "distance": "2.1",
    "offer": 14,
    "alcohol": false,
    "restaurant_open_time": 0,
    "restaurant_close_time": 12
  },
  {
    "Image": "fourth",
    "Name": "Curry Leaf",
    "rating": 3,
    "food_type": "American",
    "price_for_two": 236,
    "location": "Vasant Vihar",
    "distance": "4.2",
    "offer": 4,
    "alcohol": false,
    "restaurant_open_time": 6,
    "restaurant_close_time": 18
  },
  {
    "Image": "seventh",
    "Name": "Burger House",
    "rating": 5,
    "food_type": "Chinese",
    "price_for_two": 539,
    "location": "Ballupur",
    "distance": "10.0",
    "offer": 21,
    "alcohol": false,
    "restaurant_open_time": 21,
    "restaurant_close_time": 9
  },
  {
    "Image": "Eigth",
    "Name": "Pasta Point",
    "rating": 2,
    "food_type": "Indian",
    "price_for_two": 507,
    "location": "Jakhan",
    "distance": "8.5",
    "offer": 13,
    "alcohol": true,
    "restaurant_open_time": 7,
    "restaurant_close_time": 19
  },
  {
    "Image": "fourth",
    "Name": "BBQ Nation",
    "rating": 1,
    "food_type": "Mughlai",
    "price_for_two": 210,
    "location": "Saharanpur Road",
    "distance": "8.2",
    "offer": 19,
    "alcohol": false,
    "restaurant_open_time": 7,
    "restaurant_close_time": 19
  },
  {
    "Image": "fourth",
    "Name": "Curry Leaf",
    "rating": 3,
    "food_type": "Thai",
    "price_for_two": 1001,
    "location": "Vasant Vihar",
    "distance": "2.2",
    "offer": 7,
    "alcohol": false,
    "restaurant_open_time": 5,
    "restaurant_close_time": 17
  },
  {
    "Image": "third",
    "Name": "Noodle Nest",
    "rating": 4,
    "food_type": "Mughlai",
    "price_for_two": 1239,
    "location": "Patel Nagar",
    "distance": "1.4",
    "offer": 12,
    "alcohol": true,
    "restaurant_open_time": 21,
    "restaurant_close_time": 9
  },
  {
    "Image": "tenth",
    "Name": "Tandoori Tales",
    "rating": 2,
    "food_type": "Italian",
    "price_for_two": 2264,
    "location": "Rajpur Road",
    "distance": "6.6",
    "offer": 10,
    "alcohol": false,
    "restaurant_open_time": 16,
    "restaurant_close_time": 4
  },
  {
    "Image": "third",
    "Name": "Sushi Zen",
    "rating": 1,
    "food_type": "Thai",
    "price_for_two": 2343,
    "location": "Jakhan",
    "distance": "10.8",
    "offer": 4,
    "alcohol": false,
    "restaurant_open_time": 16,
    "restaurant_close_time": 4
  },
  {
    "Image": "First",
    "Name": "Spice Garden",
    "rating": 1,
    "food_type": "American",
    "price_for_two": 2312,
    "location": "Clock Tower",
    "distance": "10.6",
    "offer": 9,
    "alcohol": true,
    "restaurant_open_time": 7,
    "restaurant_close_time": 19
  },
  {
    "Image": "third",
    "Name": "Steak House",
    "rating": 4,
    "food_type": "Italian",
    "price_for_two": 1231,
    "location": "Vasant Vihar",
    "distance": "6.8",
    "offer": 11,
    "alcohol": false,
    "restaurant_open_time": 7,
    "restaurant_close_time": 19
  },
  {
    "Image": "sixth",
    "Name": "Green Bowl",
    "rating": 2,
    "food_type": "Mediterranean",
    "price_for_two": 1757,
    "location": "Rajpur Road",
    "distance": "1.7",
    "offer": 21,
    "alcohol": false,
    "restaurant_open_time": 3,
    "restaurant_close_time": 15
  },
  {
    "Image": "second",
    "Name": "Pizza Hub",
    "rating": 5,
    "food_type": "Mughlai",
    "price_for_two": 1580,
    "location": "Araghar",
    "distance": "4.1",
    "offer": 22,
    "alcohol": true,
    "restaurant_open_time": 11,
    "restaurant_close_time": 23
  },
  {
    "Image": "Eigth",
    "Name": "Steak House",
    "rating": 5,
    "food_type": "Thai",
    "price_for_two": 2003,
    "location": "Rajpur Road",
    "distance": "8.5",
    "offer": 13,
    "alcohol": true,
    "restaurant_open_time": 21,
    "restaurant_close_time": 9
  },
  {
    "Image": "Eigth",
    "Name": "Tandoori Tales",
    "rating": 1,
    "food_type": "Vegan",
    "price_for_two": 2421,
    "location": "Rajpur Road",
    "distance": "6.9",
    "offer": 22,
    "alcohol": true,
    "restaurant_open_time": 11,
    "restaurant_close_time": 23
  },
  {
    "Image": "fourth",
    "Name": "Chaat Junction",
    "rating": 4,
    "food_type": "Italian",
    "price_for_two": 1465,
    "location": "Jakhan",
    "distance": "9.3",
    "offer": 1,
    "alcohol": false,
    "restaurant_open_time": 1,
    "restaurant_close_time": 13
  },
  {
    "Image": "second",
    "Name": "Royal Tandoor",
    "rating": 2,
    "food_type": "Mexican",
    "price_for_two": 438,
    "location": "Saharanpur Road",
    "distance": "4.2",
    "offer": 16,
    "alcohol": false,
    "restaurant_open_time": 3,
    "restaurant_close_time": 15
  },
  {
    "Image": "sixth",
    "Name": "Dragon Wok",
    "rating": 1,
    "food_type": "Japanese",
    "price_for_two": 1583,
    "location": "Araghar",
    "distance": "9.9",
    "offer": 12,
    "alcohol": false,
    "restaurant_open_time": 3,
    "restaurant_close_time": 15
  },
  {
    "Image": "fifth",
    "Name": "Urban Biryani",
    "rating": 2,
    "food_type": "Mughlai",
    "price_for_two": 1489,
    "location": "Araghar",
    "distance": "6.7",
    "offer": 26,
    "alcohol": false,
    "restaurant_open_time": 0,
    "restaurant_close_time": 12
  },
  {
    "Image": "nine",
    "Name": "Dragon Wok",
    "rating": 3,
    "food_type": "Thai",
    "price_for_two": 704,
    "location": "Rajpur Road",
    "distance": "10.0",
    "offer": 25,
    "alcohol": true,
    "restaurant_open_time": 12,
    "restaurant_close_time": 0
  },
  {
    "Image": "First",
    "Name": "Sushi Zen",
    "rating": 2,
    "food_type": "Japanese",
    "price_for_two": 386,
    "location": "Clement Town",
    "distance": "3.2",
    "offer": 11,
    "alcohol": false,
    "restaurant_open_time": 10,
    "restaurant_close_time": 22
  },
  {
    "Image": "First",
    "Name": "Chaat Junction",
    "rating": 4,
    "food_type": "Japanese",
    "price_for_two": 1070,
    "location": "Clock Tower",
    "distance": "9.1",
    "offer": 11,
    "alcohol": true,
    "restaurant_open_time": 5,
    "restaurant_close_time": 17
  },
  {
    "Image": "seventh",
    "Name": "Green Bowl",
    "rating": 3,
    "food_type": "Chinese",
    "price_for_two": 268,
    "location": "Saharanpur Road",
    "distance": "3.4",
    "offer": 22,
    "alcohol": false,
    "restaurant_open_time": 8,
    "restaurant_close_time": 20
  },
  {
    "Image": "fourth",
    "Name": "Grill & Chill",
    "rating": 1,
    "food_type": "Mediterranean",
    "price_for_two": 2338,
    "location": "Ballupur",
    "distance": "4.7",
    "offer": 5,
    "alcohol": true,
    "restaurant_open_time": 15,
    "restaurant_close_time": 3
  },
  {
    "Image": "third",
    "Name": "Sushi Zen",
    "rating": 4,
    "food_type": "American",
    "price_for_two": 533,
    "location": "Saharanpur Road",
    "distance": "6.6",
    "offer": 24,
    "alcohol": true,
    "restaurant_open_time": 9,
    "restaurant_close_time": 21
  },
  {
    "Image": "seventh",
    "Name": "Dragon Wok",
    "rating": 1,
    "food_type": "Indian",
    "price_for_two": 1824,
    "location": "Clement Town",
    "distance": "3.6",
    "offer": 10,
    "alcohol": true,
    "restaurant_open_time": 5,
    "restaurant_close_time": 17
  },
  {
    "Image": "Eigth",
    "Name": "Royal Tandoor",
    "rating": 5,
    "food_type": "American",
    "price_for_two": 817,
    "location": "Jakhan",
    "distance": "10.0",
    "offer": 7,
    "alcohol": false,
    "restaurant_open_time": 7,
    "restaurant_close_time": 19
  },
  {
    "Image": "First",
    "Name": "Noodle Nest",
    "rating": 4,
    "food_type": "Thai",
    "price_for_two": 110,
    "location": "Ballupur",
    "distance": "10.0",
    "offer": 15,
    "alcohol": false,
    "restaurant_open_time": 20,
    "restaurant_close_time": 8
  },
  {
    "Image": "Eigth",
    "Name": "BBQ Nation",
    "rating": 1,
    "food_type": "Indian",
    "price_for_two": 2329,
    "location": "Saharanpur Road",
    "distance": "3.6",
    "offer": 15,
    "alcohol": false,
    "restaurant_open_time": 3,
    "restaurant_close_time": 15
  },
  {
    "Image": "tenth",
    "Name": "Spice Garden",
    "rating": 4,
    "food_type": "Vegan",
    "price_for_two": 968,
    "location": "Clement Town",
    "distance": "3.0",
    "offer": 12,
    "alcohol": true,
    "restaurant_open_time": 10,
    "restaurant_close_time": 22
  },
  {
    "Image": "nine",
    "Name": "BBQ Nation",
    "rating": 3,
    "food_type": "Italian",
    "price_for_two": 1180,
    "location": "Saharanpur Road",
    "distance": "1.3",
    "offer": 2,
    "alcohol": false,
    "restaurant_open_time": 8,
    "restaurant_close_time": 20
  },
  {
    "Image": "seventh",
    "Name": "Pizza Hub",
    "rating": 4,
    "food_type": "Indian",
    "price_for_two": 2151,
    "location": "Rajpur Road",
    "distance": "1.5",
    "offer": 17,
    "alcohol": true,
    "restaurant_open_time": 21,
    "restaurant_close_time": 9
  },
  {
    "Image": "fifth",
    "Name": "Veggie Delight",
    "rating": 1,
    "food_type": "Japanese",
    "price_for_two": 2481,
    "location": "Ballupur",
    "distance": "3.8",
    "offer": 24,
    "alcohol": true,
    "restaurant_open_time": 12,
    "restaurant_close_time": 0
  },
  {
    "Image": "fifth",
    "Name": "Dragon Wok",
    "rating": 4,
    "food_type": "Vegan",
    "price_for_two": 755,
    "location": "Prem Nagar",
    "distance": "4.1",
    "offer": 1,
    "alcohol": false,
    "restaurant_open_time": 20,
    "restaurant_close_time": 8
  },
  {
    "Image": "third",
    "Name": "Steak House",
    "rating": 1,
    "food_type": "Chinese",
    "price_for_two": 2465,
    "location": "Clement Town",
    "distance": "2.1",
    "offer": 13,
    "alcohol": true,
    "restaurant_open_time": 8,
    "restaurant_close_time": 20
  },
  {
    "Image": "First",
    "Name": "Sushi Zen",
    "rating": 4,
    "food_type": "Indian",
    "price_for_two": 316,
    "location": "Ballupur",
    "distance": "2.0",
    "offer": 18,
    "alcohol": true,
    "restaurant_open_time": 7,
    "restaurant_close_time": 19
  },
  {
    "Image": "Eigth",
    "Name": "Veggie Delight",
    "rating": 5,
    "food_type": "Mughlai",
    "price_for_two": 919,
    "location": "Ballupur",
    "distance": "10.6",
    "offer": 5,
    "alcohol": false,
    "restaurant_open_time": 15,
    "restaurant_close_time": 3
  },
  {
    "Image": "fifth",
    "Name": "Tandoori Tales",
    "rating": 1,
    "food_type": "Mexican",
    "price_for_two": 1746,
    "location": "Ballupur",
    "distance": "1.7",
    "offer": 4,
    "alcohol": true,
    "restaurant_open_time": 23,
    "restaurant_close_time": 11
  },
  {
    "Image": "fourth",
    "Name": "Royal Tandoor",
    "rating": 4,
    "food_type": "Mexican",
    "price_for_two": 357,
    "location": "Prem Nagar",
    "distance": "8.1",
    "offer": 6,
    "alcohol": false,
    "restaurant_open_time": 5,
    "restaurant_close_time": 17
  },
  {
    "Image": "seventh",
    "Name": "Green Bowl",
    "rating": 4,
    "food_type": "Japanese",
    "price_for_two": 2464,
    "location": "Patel Nagar",
    "distance": "3.9",
    "offer": 27,
    "alcohol": true,
    "restaurant_open_time": 9,
    "restaurant_close_time": 21
  },
  {
    "Image": "Eigth",
    "Name": "Pasta Point",
    "rating": 1,
    "food_type": "Mexican",
    "price_for_two": 1440,
    "location": "Ballupur",
    "distance": "6.9",
    "offer": 16,
    "alcohol": false,
    "restaurant_open_time": 0,
    "restaurant_close_time": 12
  },
  {
    "Image": "Eigth",
    "Name": "Noodle Nest",
    "rating": 2,
    "food_type": "Mediterranean",
    "price_for_two": 579,
    "location": "Vasant Vihar",
    "distance": "9.4",
    "offer": 9,
    "alcohol": false,
    "restaurant_open_time": 6,
    "restaurant_close_time": 18
  },
  {
    "Image": "Eigth",
    "Name": "Grill & Chill",
    "rating": 3,
    "food_type": "Mediterranean",
    "price_for_two": 1972,
    "location": "Rajpur Road",
    "distance": "3.1",
    "offer": 19,
    "alcohol": true,
    "restaurant_open_time": 7,
    "restaurant_close_time": 19
  },
  {
    "Image": "fifth",
    "Name": "Green Bowl",
    "rating": 1,
    "food_type": "Indian",
    "price_for_two": 634,
    "location": "Patel Nagar",
    "distance": "7.7",
    "offer": 9,
    "alcohol": true,
    "restaurant_open_time": 11,
    "restaurant_close_time": 23
  },
  {
    "Image": "fourth",
    "Name": "Chaat Junction",
    "rating": 5,
    "food_type": "Italian",
    "price_for_two": 2478,
    "location": "Clement Town",
    "distance": "8.3",
    "offer": 23,
    "alcohol": false,
    "restaurant_open_time": 21,
    "restaurant_close_time": 9
  },
  {
    "Image": "seventh",
    "Name": "Pasta Point",
    "rating": 5,
    "food_type": "Vegan",
    "price_for_two": 2316,
    "location": "Saharanpur Road",
    "distance": "1.9",
    "offer": 0,
    "alcohol": false,
    "restaurant_open_time": 2,
    "restaurant_close_time": 14
  },
  {
    "Image": "seventh",
    "Name": "Tandoori Tales",
    "rating": 3,
    "food_type": "Thai",
    "price_for_two": 565,
    "location": "Araghar",
    "distance": "4.6",
    "offer": 22,
    "alcohol": false,
    "restaurant_open_time": 1,
    "restaurant_close_time": 13
  },
  {
    "Image": "seventh",
    "Name": "Tandoori Tales",
    "rating": 5,
    "food_type": "Vegan",
    "price_for_two": 366,
    "location": "Ballupur",
    "distance": "11.0",
    "offer": 27,
    "alcohol": false,
    "restaurant_open_time": 15,
    "restaurant_close_time": 3
  },
  {
    "Image": "third",
    "Name": "Pasta Point",
    "rating": 1,
    "food_type": "Thai",
    "price_for_two": 1242,
    "location": "Araghar",
    "distance": "8.2",
    "offer": 18,
    "alcohol": false,
    "restaurant_open_time": 14,
    "restaurant_close_time": 2
  },
  {
    "Image": "third",
    "Name": "Green Bowl",
    "rating": 3,
    "food_type": "Mediterranean",
    "price_for_two": 1382,
    "location": "Saharanpur Road",
    "distance": "1.9",
    "offer": 2,
    "alcohol": false,
    "restaurant_open_time": 7,
    "restaurant_close_time": 19
  },
  {
    "Image": "seventh",
    "Name": "Green Bowl",
    "rating": 1,
    "food_type": "Indian",
    "price_for_two": 2241,
    "location": "Saharanpur Road",
    "distance": "5.0",
    "offer": 28,
    "alcohol": false,
    "restaurant_open_time": 3,
    "restaurant_close_time": 15
  },
  {
    "Image": "second",
    "Name": "Steak House",
    "rating": 1,
    "food_type": "Vegan",
    "price_for_two": 1621,
    "location": "Prem Nagar",
    "distance": "2.6",
    "offer": 14,
    "alcohol": false,
    "restaurant_open_time": 12,
    "restaurant_close_time": 0
  },
  {
    "Image": "tenth",
    "Name": "Veggie Delight",
    "rating": 5,
    "food_type": "American",
    "price_for_two": 2055,
    "location": "Prem Nagar",
    "distance": "11.0",
    "offer": 13,
    "alcohol": false,
    "restaurant_open_time": 22,
    "restaurant_close_time": 10
  },
  {
    "Image": "sixth",
    "Name": "BBQ Nation",
    "rating": 1,
    "food_type": "Japanese",
    "price_for_two": 801,
    "location": "Clock Tower",
    "distance": "9.8",
    "offer": 10,
    "alcohol": false,
    "restaurant_open_time": 14,
    "restaurant_close_time": 2
  },
  {
    "Image": "third",
    "Name": "Steak House",
    "rating": 3,
    "food_type": "American",
    "price_for_two": 2175,
    "location": "Araghar",
    "distance": "8.6",
    "offer": 11,
    "alcohol": false,
    "restaurant_open_time": 6,
    "restaurant_close_time": 18
  },
  {
    "Image": "Eigth",
    "Name": "Dragon Wok",
    "rating": 3,
    "food_type": "Mughlai",
    "price_for_two": 1563,
    "location": "Clock Tower",
    "distance": "6.4",
    "offer": 15,
    "alcohol": false,
    "restaurant_open_time": 21,
    "restaurant_close_time": 9
  },
  {
    "Image": "tenth",
    "Name": "Curry Leaf",
    "rating": 1,
    "food_type": "Indian",
    "price_for_two": 1845,
    "location": "Araghar",
    "distance": "8.4",
    "offer": 1,
    "alcohol": false,
    "restaurant_open_time": 11,
    "restaurant_close_time": 23
  },
  {
    "Image": "sixth",
    "Name": "Green Bowl",
    "rating": 2,
    "food_type": "Thai",
    "price_for_two": 1680,
    "location": "Clock Tower",
    "distance": "7.0",
    "offer": 10,
    "alcohol": false,
    "restaurant_open_time": 21,
    "restaurant_close_time": 9
  },
  {
    "Image": "fifth",
    "Name": "Royal Tandoor",
    "rating": 4,
    "food_type": "Vegan",
    "price_for_two": 1836,
    "location": "Vasant Vihar",
    "distance": "5.9",
    "offer": 12,
    "alcohol": false,
    "restaurant_open_time": 5,
    "restaurant_close_time": 17
  },
  {
    "Image": "fourth",
    "Name": "Curry Leaf",
    "rating": 1,
    "food_type": "Indian",
    "price_for_two": 1117,
    "location": "Prem Nagar",
    "distance": "9.4",
    "offer": 15,
    "alcohol": true,
    "restaurant_open_time": 23,
    "restaurant_close_time": 11
  },
  {
    "Image": "second",
    "Name": "Grill & Chill",
    "rating": 4,
    "food_type": "Japanese",
    "price_for_two": 444,
    "location": "Araghar",
    "distance": "5.4",
    "offer": 12,
    "alcohol": false,
    "restaurant_open_time": 16,
    "restaurant_close_time": 4
  },
  {
    "Image": "fifth",
    "Name": "Curry Leaf",
    "rating": 3,
    "food_type": "American",
    "price_for_two": 1518,
    "location": "Jakhan",
    "distance": "9.5",
    "offer": 16,
    "alcohol": true,
    "restaurant_open_time": 18,
    "restaurant_close_time": 6
  },
  {
    "Image": "tenth",
    "Name": "Steak House",
    "rating": 3,
    "food_type": "Italian",
    "price_for_two": 337,
    "location": "Rajpur Road",
    "distance": "5.8",
    "offer": 9,
    "alcohol": false,
    "restaurant_open_time": 10,
    "restaurant_close_time": 22
  },
  {
    "Image": "Eigth",
    "Name": "Green Bowl",
    "rating": 5,
    "food_type": "Mexican",
    "price_for_two": 1179,
    "location": "Prem Nagar",
    "distance": "10.6",
    "offer": 20,
    "alcohol": true,
    "restaurant_open_time": 6,
    "restaurant_close_time": 18
  }
];


function getrestrorent(restaurants){

  const root = document.getElementById('root');
    restaurants.forEach(restaurants  => {
         
        //create a card
          //1:img
          //2: card content div
            // card header div 1
               // name
               // rating
            // card footer div 2
               // food type
               // price
            // card location div 3
               //loaction
               //distance
     // card
     const card = document.createElement('div');
     card.classList.add('card');
     
     // image
     const image = document.createElement('img');
     image.src = `Images/${restaurants.Image}.jpeg`;

     //card content
     const card_content = document.createElement('div');
     card_content.classList.add('card-content');

     //card header
     const card_header = document.createElement('div');
     card_header.classList.add('card-header');

     const h3 = document.createElement('h3');
     h3.innerHTML = restaurants.Name;

     const rate = document.createElement('span');
     rate.textContent = "Rating : " + restaurants.rating;
     rate.classList.add('rating');

     card_header.appendChild(h3);
     card_header.appendChild(rate);

      //card footer
     const card_footer = document.createElement('div');
     card_header.classList.add('card-footer');

     const food = document.createElement('span')
      food.textContent = restaurants.food_type;

      const price = document.createElement('span');
      price.textContent = "Price"+ restaurants.price_for_two+"₹";

      card_footer.appendChild(food);
      card_footer.appendChild(price);

      //card location
     const card_location = document.createElement('div');
     card_header.classList.add('card-location');

      const loaction = document.createElement('span')
      food.textContent = restaurants.loaction;

      const distance = document.createElement('span');
      price.textContent = restaurants.distance+"Km";

      card_location.appendChild(loaction);
      card_location.appendChild(distance)

      card_content.appendChild(card_header);
      card_content.appendChild(card_footer);
      card_content.appendChild(card_location);

      card.appendChild(image);
      card.appendChild(card_content);

      root.appendChild(card);

     






    });

}

getrestrorent(restaurants)


document.getElementById('Offers');

document.getElementById('Rating').addEventListener('click',()=>{

 const result =  restaurants.filter(obj=>obj.rating>4.5);
 document.getElementById('root').replaceChildren();
 getrestrorent(result);

});;

document.getElementById('Serve Alcohol').addEventListener('click',()=>{

 const result =  restaurants.filter(obj=>obj.alcohol);
 document.getElementById('root').replaceChildren();
 getrestrorent(result);

});


document.getElementById('Open now');

document.getElementById('filter').addEventListener('click',()=>{

  document.getElementsById('filter-container').classList.remove('hidden');
});

document.getElementById('clear-btn').addEventListener('click',()=>{
 const element =  document.querySelector('input[name="sort"]:checked');
 const ans = element.value;

 if(ans === "rating"){
  restaurants.sort((a,b)=>b.rating-a.rating);
 }
  else if(ans === "High to Low") {
   restaurants.sort((a,b)=>b.price_for_two - a.price_for_two)
  }

  else if(ans === "Low to High")
  {
     restaurants.sort((a,b)=>a.price_for_two - b.price_for_two)
  }
  else if(ans === "Distance")
  {
    restaurants.sort((a,b)=>a.distance - b.distance);
  }
   document.getElementById('root').replaceChildren();
     document.getElementsById('filter-container').classList.add('hidden');

   getrestrorent(restaurants);

})

