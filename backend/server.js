// 1. Load environment variables from .env file
require('dotenv').config();

// 2. Import express library
const express = require('express');

// 3. Import cors library
const cors = require('cors');

// 4. Create the express application
const app = express();

// 5. Tell express to understand JSON data in requests
app.use(express.json());

// 6. Enable CORS so frontend can talk to this backend
app.use(cors());

// 7. A simple test route
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Second Brain AI server is running' 
  });
});

// 8. Read port from .env or use 5000 as default
const PORT = process.env.PORT || 5000;

// 9. Start listening for requests
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});