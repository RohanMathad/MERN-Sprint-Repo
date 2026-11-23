import express from "express"
import dotenv from "dotenv"

import cors from "cors"
import router from "./routes/routes.js";

dotenv.config()

const PORT = process.env.PORT || 5000;


const app = express();
app.use(cors())
app.use(express.json())


app.use('/api', router)


app.listen(PORT,  () => {
    console.log(`server connected on port http://localhost:${PORT}`)
})

