import { Schema } from "mongoose";
import mongoose  from "mongoose";


const employSchema = new Schema({
    userName : {
        type:String,
        unique:true
    },
    phone:{
        type:String
    },
    
},
{timestamps:true}
)

const Employ = mongoose.model("employ","employSchema");

export default Employ;