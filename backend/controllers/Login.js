import mongoose from "mongoose";
import Admin from "../models/Admin.js";


export const login = async(req,res)=>{
     try {

        const {email,password} = req.body;

        if(!email || !password){
            return res.status(404).json({
                success:false,
                message:"Password or email is missing. Please fill all the required fields"
                
            })
        }

        const user = await Admin.findOne({email:email,password:password})



        if(!user){

            return res.status(404).json({
                success:false,
                message:"Invalid password or email."
            })
        }

    

        return res.status(200).json({
            success:true,
            message:"Logged in successfully",
            data:user
        })


        
     } catch (error) {
        console.log("Error in login controller", error)
        res.status(500).json({
            success:false,
            message:"Failed to login",
            err:error.message  
        })
     }
}