const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectToDB } = require('./db/connect');
const userRoutes = require('./routes/user.routes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server is running');
});

// Routes
app.use('/users', userRoutes);

const startServer = async () => {
  await connectToDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

startServer();
