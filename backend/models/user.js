const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
       type:String,
       minlength:[3,"Minimum Three Characters Required"],
       required:true,
       trim:true,
    },
    email:{
       type:String,
       minlength:[8,"Minimum Eight Characters Required"],
       required:true,
       trim:true,
       lowercase:true,
    },
    password:{
       type:String,
       minlength:[8,"Minimum Length must be 8"],
       required:true,
    },
    age:{
       type:Number,
       required:true,

    },
    role:{
      type:String,
      default:"user",
    },
    profilePhotoKey:{
      type:String,
      default:null
    }
})

module.exports = mongoose.model("User", userSchema);