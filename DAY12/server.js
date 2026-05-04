const express = require('express');
const path = require('path');
const app = express();

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Serve the static HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Handle the POST request
app.post('/register', (req, res) => {
    const userData = req.body;
    console.log("Data Received:", userData);
    res.send("Got data");
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
