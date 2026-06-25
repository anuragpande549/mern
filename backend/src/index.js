import app from "./app.js";
import dbConnect from "./config/dbConnect.js";

const createServer = async () =>{
    try {
        await dbConnect()
        app.listen(process.env.PORT, ()=>{
            console.log("server is started in port " + process.env.PORT)
        })

    } catch (error) {
        console.log(error);
    }
}

createServer();