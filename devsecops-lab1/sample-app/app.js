const express = require('express');
const app = express();

// SECURITY ISSUE: No input validation
app.post('/login', (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    // SECURITY ISSUE: SQL Injection vulnerability
    const query = "SELECT * FROM users WHERE username='" + username + "' AND password='" + password + "'";

    // SECURITY ISSUE: Hardcoded credentials
    if (username === 'admin' && password === 'password123') {
        res.send('Login successful');
    } else {
        res.send('Login failed');
    }
});

app.listen(3000, () => console.log('App running on port 3000'));
