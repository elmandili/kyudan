import mongoose from "mongoose";

export default mongoose.connect('mongodb://localhost:27017/kyudan')
.then(()=>{
    console.log("connected to MongoDB")
})
.catch((err)=> {
    console.log(err)
})