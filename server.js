const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = 'mongodb://localhost:27017/movieapp'; // Chansing cloud

mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const movieRoutes = require('./routes/movies');
app.use('/api/movies', movieRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});