const express = require('express');
const routerUser = express.Router();
const fs = require('fs');
const path = require('path');

/*
- Return all details from user.json file to client as JSON format
*/
/*routerUser.get('/profile', (req, res, next) => {
  const error = new Error('Forced test error');
  next(error); // This line forces the error middleware to run
});*/




/*
- Modify /login router to accept username and password as JSON body parameter
- Read data from user.json file
- If username and password is valid then send response as below 
    {
        status: true,
        message: "User Is valid"
    }
- If username is invalid then send response as below 
    {
        status: false,
        message: "User Name is invalid"
    }
- If password is invalid then send response as below 
    {
        status: false,
        message: "Password is invalid"
    }
*/
routerUser.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ status: false, message: "Username and password required" });
  }

  const userFilePath = path.join(__dirname, '..', 'user.json');
  fs.readFile(userFilePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ status: false, message: "Server error reading user data" });
    }

    const userData = JSON.parse(data);

    if (userData.username !== username) {
      return res.json({ status: false, message: "User Name is invalid" });
    }

    if (userData.password !== password) {
      return res.json({ status: false, message: "Password is invalid" });
    }

    return res.json({ status: true, message: "User Is valid" });
  });
});

/*
- Modify /logout route to accept username as parameter and display message
    in HTML format like <b>${username} successfully logout.<b>
*/
routerUser.get('/logout', (req, res) => {
  const username = req.query.username;  // Accept username as query param

  if (!username) {
    return res.status(400).send('<b>Username is required to logout.<b>');
  }

  res.send(`<b>${username} successfully logged out.<b>`);
});

module.exports = routerUser;
