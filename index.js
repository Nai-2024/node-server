
// require() is a CommonJS function used to import modules in Node.js.
// 'express' → the package name
// require('express') → imports Express
// const express = ... → stores it in a variable

// express() is a function that creates your server application
// Call the Express function.  It returns an app (server). Store it in variable app

// 
const express = require('express');

const app = express(); // Creating an instance of Express, which is our server application

// rout handelr
app.get('/', (req, res) => { // '/' This is the homepage route req → request from user . res → response you send back
  res.send('Hello World'); // Sends response to browser
});

const PORT = process.env.PORT || 5001; // Use the PORT environment variable if available, otherwise default to 5001
app.listen(PORT);  // You can open in browser: http://localhost:5001/ to see the result . app.listen() starts the server and listens for incoming requests on a specified port.
 