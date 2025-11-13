import Book from "../models/book.js";

const addBook = async (req,res)=>{
    try {
        let {title, isbn, published_date, author} = req.body;

        if (!isbn) {
            return res.status(400).json({message: "All fields are required!"})
        }

        let checkAuthor = await Author.findById(author)

        if (!checkAuthor) {
            return res.status(404).json({message:"Author not found"})
        }

        let newBook = await Book.create({
            title,
            isbn,
            published_date,
            author,
        })

        res.status(201).json({message: "Book created successfully"})
    } catch (error) {
        console.log(error)
        res.status(500).send(error)
    }
}



const getBooks = async(req,res)=>{
    try {
        let myBooks = await Book.find();

        if (!myBooks || myBooks.length == 0) {
            return res.status(404).json({message:"No books found"});
        }

        res.status(200).json(myBooks)

    } catch (error) {
        res.status(500).json({message:"Error while fetching books"});
        console.log(error)
        
    }
}




const getOneBook = async (req,res)=>{
    try {
        let {id} = req.params;
        
        let oneBook = await Book.findById(id);

        if (!oneBook) {
            return res.status(404).json({message:"Book not found."})
        }

        res.status(200).json(oneBook)

    } catch (error) {
        res.status(500).json({message:"Error while fetching book"});
        console.log(error)
    }
}




// const post = async (req,res)=>{
//     try {
//         let {title, isbn, published_date, author} = req.body;

//         if (!title || !isbn || !published_date || !author) {
//             return res.status(404).json({message: "All fields are required!"})
//         }

//         let newBook = await Book.create({
//             title,
//             isbn,
//             published_date,
//             author
//         })

//         res.status(201).json({message: "book added successfully"})

//     } catch (error) {
//         console.log(error)
//         res.status(500).send(error)
//     }
// }

const putOneBook = async (req,res)=>{
    try {
        let {id} = req.params;
        let newData = req.body
        
        let oneBook = await Book.findByIdAndUpdate(id, newData, {new:true});

        if (!oneBook) {
            return res.status(404).json({message:"Book not found."})
        }

        res.status(200).json({message: "Book updated successfully"})

    } catch (error) {
        res.status(500).json({message:"Error while fetching book"});
        console.log(error)
    }
}

const delBook = async (req,res)=>{
    try {
        let {id} = req.params;

        let oneBook = await Book.findByIdAndDelete(id);

        if (!oneBook) {
            return res.status(404).json({message: "Book not found"});
        }

        res.status(200).json({message: "Book deleted successfully"});


    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Error deleting book"});
    }
}

const postBook = async(req,res)=>{
    try {
        let myBooks = await Book.find();

        if (!myBooks || myBooks.length == 0) {
            return res.status(404).json({message:"No books found"});
        }

        res.status(200).json(myBooks)

    } catch (error) {
        res.status(500).json({message:"Error while fetching books"});
        console.log(error)
        
    }
}

const postOneBook = async (req,res)=>{
    try {
        let {id} = req.params;
        
        let oneBook = await Book.findById(id);

        if (!oneBook) {
            return res.status(404).json({message:"Book not found."})
        }

        res.status(200).json(oneBook)

    } catch (error) {
        res.status(500).json({message:"Error while fetching book"});
        console.log(error)
    }
}




export{
    addBook,
    getBooks,
    getOneBook,
    putOneBook,
    delBook,
    postBook,
    postOneBook
}