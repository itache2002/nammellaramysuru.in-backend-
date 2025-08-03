const express = require('express');
require('dotenv').config();
const db = require('./src/config/db');

const eventRoutes = require('./src/routes/eventRoutes');
const userRoutes = require('./src/routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('./public'));



app.get('/', (req, res) => {
  res.send('Mysuru Event API is running!');
});

// --- 2. Use the routes ---
app.use('/api/events', eventRoutes);
app.use('/api/users', userRoutes);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});