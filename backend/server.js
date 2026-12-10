const dns=require("node:dns")
dns.setServers(["8.8.8.8","1.1.1.1"])

const express = require("express")
const cors = require("cors")

const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const taskRoutes = require("./routes/taskRoutes")
const userRoutes = require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")
const errorhandling = require("./middleware/errorhandlingmiddleware")
const ratelimit = require("./middleware/ratelimitmiddleware")

const app = express()

const allowedorigin = [
    "http://localhost:5173",
    "https://mern-stack-mu-seven.vercel.app"
]

const corsOptions = {
    origin: function(origin, callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigin.includes(origin)){
            callback(null,true)
        }
        else{
            callback(new Error("Not allowed by cors"))
        }
    },
    methods: ["GET","POST","PUT","PATCH","DELETE"],
    allowedHeaders: ["Content-type","Authorization"]
}

app.use(cors(corsOptions))
app.use(express.json())

app.use(ratelimit)
app.use("/api/tasks", taskRoutes)
app.use('/api/users',ratelimit, userRoutes);
app.use('/api/auth', ratelimit, authRoutes)
app.use(errorhandling)

app.listen(5001,()=>{
    console.log("Server running on port 5001")
})