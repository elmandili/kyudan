import mongoose from "mongoose";

const tech_schema = new mongoose.Schema({
    category: {type: String, required: true},
    level: {type: Number, required: true},
    title: {type: String, required: true},
    video_link: {type: String, required: true},
    description: {type: String, required: true}
})

export default mongoose.model('techniques', tech_schema);