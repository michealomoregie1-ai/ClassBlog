import mongoose from "mongoose";
const Schema = mongoose.Schema;

const authorSchema = new Schema({
    name: {
        type: String, 
        required: true
    },
    bio: String,
    birthdate: Date

}, {timestamps:true})

const Author = mongoose.model('author', authorSchema); 

export default Author;