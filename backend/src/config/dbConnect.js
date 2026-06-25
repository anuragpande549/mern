import mongoose from "mongoose"

const dbConnect = async () =>{
    try {
        const connect = await mongoose.connect(process.env.MONGO_DB_URL+process.env.DB_NAME)
        if(!connect){
            console.log("DB connection failed")
        }

        console.log("db Connect SuccessFull ");
        return connect;
    } catch (error) {
        console.log({error})
        process.exit(1)
    }
}

export default dbConnect;