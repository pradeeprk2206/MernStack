const mangoose=require("mangoose")
const userSchema=new mangoose.schema(
    {
        name:String,
        email:String,
        password:String,
        age:Number 
    }
)
module.exports=mangoose.module("user",userSchema);