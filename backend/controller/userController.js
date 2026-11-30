const User = require("../models/user")

const registerUser = async(req, res) =>{
    try{
        const { name, email, password, age} = req.body
        if(!name||!email||!password||!age){
            res.status(400).json({
                success:false,
                message:"All Fields are Required"
            })
        }
        const existinguser= await User.findOne({email})

            if(existinguser)
            {
                res.status(409).json({
                    success:false,
                    message:"user already exists",
                    data:email

                })
            }
        const data = new User({
            name,
            email,
            password,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}

const loginUser=async(req,res)=>{
    try
    {
        const {email,password}=req.body
        const user=await User.findOne({email})
        if(!user)
        {
            return res.status(400).json({
                success:false,
                message:"The user not found"
            })
        }
        if(user.password!=password)
        {
            return res.status(400).json({
                success:false,
                message:"The password is wrong"
            })
        }
       
        return res.status(200).json({
          success:true,
          message:"the login successful",
          userdata:{
             name:user.name,
             email:user.email,
             id:user.id,
             password:user.password,
             age:user.age}
        })
    }
    catch(error){
        console.log(Error)
    }

}
module.exports = {registerUser,loginUser}