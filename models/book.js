import mongoose from "mongoose";
const Schema = mongoose.Schema;

const bookSchema = new Schema({
     title:{
        type: String,
        required: true
    },
    isbn:{
        type: String,
        required: true
    },
    published_date: Date,
    author:{
        type: mongoose.Schema.ObjectId,
        ref:'Author'
    },
      status:{
        type:String,
        enum:["available",'borrowed'],
        default:"available"

    }
}, {timestamps:true})

const Book = mongoose.model('book', bookSchema); 

export default Book;