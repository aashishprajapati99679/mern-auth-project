import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({

    name : {type:String , required : true},
    email : {type:String , required : true , unique : true},
    address : {type:String , required : true},
    phone : {type:Number , required : true , maxlength : 10},
    password : {type:String , required : true},

},{
    timestamps : true,
    toJSON : {virtuals : true},
    toObject : {virtuals : true}
});


userSchema.virtual("fulldetails").get(function(){
    return (
        this.name + " " + this.address + " " + this.phone
    )
});

userSchema.pre('save' , async function(){
    try {
        if(!this.isModified('password')){return}
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password , salt);
        console.log('password updated');
        
    } catch (error) {
        console.log(error);
    }
})

userSchema.post('save', async function(){
    console.log("Post middleware");
})

const User = mongoose.model('ecommerce', userSchema);

export default User;   