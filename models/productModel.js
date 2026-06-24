import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name : {type : String , required : true},
    price : {type : String , required : true},
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "ecommerce",
        required : true
    }
},
{
    timestamps : true
}) 

const Product = mongoose.model("products" , productSchema);

export default Product;
