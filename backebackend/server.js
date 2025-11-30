const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Trust Leasing DZ – Car data
let cars = [
  {
    id: 1,
    brand: 'Toyota',
    model: 'Corolla',
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    dailyPrice: 42.00,
    monthlyPrice: 1050,
    deposit: 250,
    status: 'available',
    images: ['https://via.placeholder.com/150/92c952']
  },
  {
    id: 2,
    brand: 'Dacia',
    model: 'Duster',
    year: 2023,
    fuelType: 'Diesel',
    transmission: 'Manual',
    dailyPrice: 38.50,
    monthlyPrice: 950,
    deposit: 200,
    status: 'available',
    images: ['https://via.placeholder.com/150/148184']
  },
  {
    id: 3,
    brand: 'Peugeot',
    model: '308',
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    dailyPrice: 45.00,
    monthlyPrice: 1100,
    deposit: 300,
    status: 'rented',
    images: ['https://via.placeholder.com/150/771796']
  }
];

// API endpoint
app.get('/api/cars', (req, res) => {
  res.json(cars);
});

app.listen(PORT, () => {
  console.log('✅ Trust Leasing DZ backend running');
});  }
];

app.get('/api/cars', (req, res) => {
  res.json(cars);
});

app.listen(PORT, () => {
  console.log('✅ Trust Leasing DZ backend running');
});
