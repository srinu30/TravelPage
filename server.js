const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

const places = [
  { id: 1, name: "Jaipur City Palace - Jaipur", price: 1200, category: "Historical", description: "A royal palace showcasing Rajasthani and Mughal architecture."},
  { id: 2, name: "Goa Beaches - Goa", price: 2500, category: "Beach", description: "Famous beaches with nightlife, water sports, and vibrant culture." },
  { id: 3, name: "Backwaters - Kerala", price: 1800, category: "Adventure", description: "Serene backwaters ideal for houseboat cruises." },
  { id: 4, name: "Golden Temple - Amritsar", price: 1000, category: "Religious", description: "A sacred Sikh shrine known for its stunning architecture." },
  { id: 5, name: "Hyderabad - Hi-Tech City", price: 2200, category: "Adventure", description: "A bustling metropolis with a blend of modernity and tradition." },
  { id: 6, name: "India Gate - Delhi", price: 1400, category: "Adventure", description: "A war memorial surrounded by lush gardens." },
  { id: 7, name: "Gateway of India - Mumbai", price: 1600, category: "Historical", description: "An iconic arch monument overlooking the Arabian Sea." },
  { id: 8, name: "Golconda Fort - Hyderabad", price: 1300, category: "Historical", description: "A magnificent fortress with stunning architecture and rich history." },
  { id: 9, name: "Ooty - Tamil Nadu", price: 1500, category: "Hill Station", description: "A serene hill station known as the Queen of Hills, famous for its tea gardens, botanical gardens, and scenic lake." }
];

// ✅ Route for all places
app.get("/places", (req, res) => {
  res.json(places);
});

app.get('/', (req, res) => {
    res.send('Welcome to the Travel App API');
});

// ✅ Route for a single place by id
app.get("/places/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const place = places.find(p => p.id === id);
  if (place) {
    res.json(place);
  } else {
    res.status(404).json({ message: "Place not found" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
