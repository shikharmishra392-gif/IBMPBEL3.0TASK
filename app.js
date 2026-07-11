const express = require('express');
 const app = express();
  app.get("/", (req, res) => { res.send("Hello docker is running"); });
  app.listen(3000, '0.0.0.0', () => { 
    console.log("app run on 3000...."); 
});