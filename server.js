const express = require('express')
const connectDb = require('./config/db')
const productRoutes = require('./routes/productRoutes');

const app = express()

connectDb();

app.use(express.json());

app.use('/api', productRoutes);

app.listen(5000, ()=>{
    console.log("Server is Running on port 5000");
})