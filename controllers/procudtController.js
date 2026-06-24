import Product from "../models/productModel.js";

export const productCreate = async(req , res) =>{
    try {
        const {name , price } = req.body;
        const product = await Product.create({
            name , 
            price,
            user : req.userId
        });
        res.status(201).json({
            success: true,
            product
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });       
    }
}

export const getProducts = async (req , res)=>{
    try {
        const product = await Product.find().populate("user" , "name email address");
        res.status(200).json({
            success: true,
            product
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};