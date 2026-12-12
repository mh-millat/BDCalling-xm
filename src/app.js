import express, { Router } from "express"
import prisma from "./libs/prisma.js"
import cors from "cors"
import authRoute from "./router/router.js"

const app = express()
app.use(express.json())
app.use(cors())


app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "backend server is running"
    })
})

// app.use("/", authRoute)
app.use("/product", authRoute);

export default app;