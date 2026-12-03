const User = require("../models/user")


const getusers=async(req,res)=>{
        try{
            const users=await User.find().select("-password")
            res.status(200).json({
                success:true,
                message:"data fetched",
                data:users
            })
        }
        catch(error){
           next(error)
        }
    }

const getusersById=async(req,res)=>{
    try{
        const userdata=await User.findById(req.user.id).select("-password") 
        res.status(200).json({
            success:true,
            message:"Data Fetched Successfully",
            data:userdata
        })
    }
    catch(error)
    {
       next(error)
    }
}
module.exports = {getusers,getusersById}