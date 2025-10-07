const express = require('express');
const app = express();
const path = require('path');
const userRouter = require('./routes/users'); // Make sure this file exists!

// Middleware to parse JSON request bodies
app.use(express.json());

// Use User Router with correct path
app.use('/api/v1/user', userRouter);

// Serve home.html when client accesses /home
app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'home.html'));
});

// Error handling middleware - send 500 status and "Server Error" message
app.use((err, req, res, next) => {
  res.status(500).send('Server Error');
});

// Start server on port from env or 8081
app.listen(process.env.port || 8081);
console.log('Web Server is listening at port ' + (process.env.port || 8081));
