import express, { urlencoded } from "express"
import employRoutes from "./routes/employ.routes.js";


const app = express();

app.use(urlencoded({extended:true}))

app.get("/",(req, res)=>{
    res.send("hello test");
});

app.use(employRoutes)


export default app;