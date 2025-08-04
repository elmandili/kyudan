import mongoose from "mongoose";

const final_schema = new mongoose.Schema({
    date: {type: Date, required: true},
    // category: {type: String, required: true},
    competition_name: {type: String, required: true},
    first_place_link_aikido: {type: String, required: true},
    third_place_link_aikido: {type: String, required: true},
    first_place_link_jodo: {type: String, required: true},
    third_place_link_jodo: {type: String, required: true},
    first_place_link_iaido: {type: String, required: true},
    third_place_link_iaido: {type: String, required: true},
    
})

export default mongoose.model('finals', final_schema);