import axios from "axios"
const API=axios.create({
    baseURL:"https://mern-stack-nurc.vercel.app"
})
export default API