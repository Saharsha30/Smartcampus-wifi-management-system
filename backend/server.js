import express from "express"
import dotenv from "dotenv"
import { dbConnect } from "./util/database.js"
import router from "./routes/routes.auth.js"
import cors from "cors"

const app = express()


dotenv.config()

const PORT = process.env.PORT || 5000

const corsOptions = {
  origin: 'http://localhost:5173', 
  credentials: true, 
};


app.use(cors(corsOptions));



app.use(express.json());

app.use('/api',router);



app.listen(PORT,(req,res)=>{
    console.log("Server is listening at PORT no.",PORT)
    console.log("link: http://localhost:"+PORT)
     dbConnect()
})