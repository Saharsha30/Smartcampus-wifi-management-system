import mongoose from "mongoose"

const adminSchema = new mongoose.Schema({
    
    name:{
        type:String,
        required:true
    },


    email:{
        type:String,
        required:true
    },


    password:{
        type:String,
        minLength: [5, 'Password must be at least 5 characters long.'],
        required:true
    }
})


const Admin = new mongoose.model("Admin",adminSchema);

export default Admin;
