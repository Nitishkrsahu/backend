const express = require('express');
const Product = require('../model/product');

const router = express.Router();

router.post('/products', async (req, res)=>{
    try{
        const {Name, Price} = req.body;
        const product = await Product.create({
            Name,
            Price,
        });
        res.status(201).json({message: "product is created", product})
    }catch(err){
        res.status(500).json({message: err.message});
    }
})

module.exports = router