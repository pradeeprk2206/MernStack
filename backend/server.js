const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
const limiter=require("./middleware/ratelimitmiddleware")

dotenv.config()
connectDB()
const userRoutes = require("./routes/userRoutes")
const app = express()
app.use(cors())
app.use(express.json())
const authRoutes=require("./routes/authroutes")
const errormiddleware = require("./middleware/errorhandlingmiddleware")
app.use(limiter)
app.use("/api/users",limiter, userRoutes);
app.use("/api/auth",limiter,authRoutes)
app.use(errormiddleware)
app.get("/api/get", (req, res) => {
  res.json({ message: "API is working" });
});

app.listen(5001,()=>{
    console.log("Server is running on port 5001")
})