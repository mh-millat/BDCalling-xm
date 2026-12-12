import app from "./src/app.js";
import prisma from "./src/libs/prisma.js";


const PORT =  process.env.PORT || 5000;

const startServer = async()=>{
    try{
        await prisma.$connect()
        console.log("data connected successfully")
        app.listen(PORT,()=>{
            console.log(`Local server is running on port: ${PORT}`)
        })

    }catch(error){
        console.log("server is startup", error)
        await prisma.$disconnect()
        process.exit(1)
    }
}

startServer()