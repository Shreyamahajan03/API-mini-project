const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

//import routes
const taskRoutes = require("./routes/tasks");

//Use routes
app.use("/api/tasks", taskRoutes);


// start the server

app.listen(PORT, ()=>{
    console.log("server running on http://localhost:3000");

});

