import User from "../models/userEcommerce.js";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';

const createToken = (id)=>{
    return jwt.sign({id} , process.env.JWT_SECRET , {expiresIn : "1d"}) 
}

export const userCreate = async(req, res) =>{
    try {
        const {name ,  email, address , phone , password} = req.body;

        if(!name || !email || !address || !phone || !password){
            return res.json({
                success : false,
                message : "all filed ae required"
            })
        }

        const isMatch = await User.findOne({ email });
        if(isMatch){
            return res.json({
                success : false,
                message : "User already exists"
            })
        }
        // const salt = await bcrypt.genSalt(10);
        // const hashpassword = await bcrypt.hash(password , salt)
        
        const user = await User.create({
            name , 
            email,
            address,
            phone,
            password //: hashpassword

        })
        const token  = createToken(user._id);
        res.status(201).json({
            success: true,
            token,
            message: "Register Successfully",
            user
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const userLogin = async(req, res)=>{
    try {
            const {email , password} = req.body;
    if(!email || !password){
        return res.status(400).json({
            success : false,
            message : "All filed are required"
        })
    }  
    const user = await User.findOne({ email });
    if(!user){
        return res.status(401).json({
            success : false,
            message : "User not found"
        })
    }
    const checkPassword = await bcrypt.compare(password , user.password)
    if (!checkPassword) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });
    }
    const token = createToken(user._id);

     res.status(200).json({
            success: true,
            token,
            message: "Login Successful"
        });

    } catch (error) {
       console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        }); 
    }
}

export const userAll = async(req , res)=>{
    try {
        const users = await User.find();
        if(users.length === 0){
            return res.json({
                success : false,
                message : "User's not found"
            })
        }
        res.status(200).json({
            success : true,
            users
        })
        
    } catch (error) {
       console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });         
    }
}

export const userSingle = async(req , res)=>{
    try {
        const user = await User.findById(req.params.id)
        res.status(200).json({
            success : true , 
            user
        })
    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        }); 
    }
}

export const userUpdate = async(req , res)=>{
    try {
        const {name, email , address , phone, password } = req.body;

        let updateData = {
            name , 
            email,
            address,
            phone
        };

        if(password){
            const salt = await bcrypt.genSalt(10);
            const hashpassword = await bcrypt.hash(password , salt);
            updateData.password = hashpassword;
        }

        const user = await User.findByIdAndUpdate(req.params.id , updateData ,{
            new : true
        });

        if (!user) {
           return res.status(404).json({
           success: false,
           message: "User Not Found"
           });
        }
        res.status(200).json({
            success: true,
            message: "User Updated Successfully",
            user
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
}

export const userDelete = async (req, res) => {
    try {

        const user =
            await User.findByIdAndDelete(
                req.params.id
            );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User Deleted Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};