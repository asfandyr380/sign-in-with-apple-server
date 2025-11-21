require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse URL-encoded bodies (as sent by HTML forms)
app.use(bodyParser.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(bodyParser.json());

/**
 * Handles the callback from Apple's Sign In with Apple flow.
 * This endpoint receives a POST request from Apple with the authorization code and state.
 * It then redirects the user back to the Android app using a custom intent URL.
 */
app.post('/callbacks/sign_in_with_apple', (req, res) => {
    const androidPackageIdentifier = process.env.ANDROID_PACKAGE_IDENTIFIER;
    const packageName = androidPackageIdentifier || 'com.example.app';

    const redirect = `intent://callback?${new URLSearchParams(
        req.body
    ).toString()}#Intent;package=${packageName};scheme=signinwithapple;end`;

    res.redirect(307, redirect);
});

app.get('/', (req, res) => {
    res.send('Sign in with Apple Redirect Server is running.');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
