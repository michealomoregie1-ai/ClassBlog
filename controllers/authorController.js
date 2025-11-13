import Author from "../models/author.js";

const addAuthor = async (req,res)=>{
    try {
        let {name, bio, birthdate} = req.body;

        if (!name || !bio || !birthdate) {
            return res.status(400).json({message: "All fields are required!"})
        }

        let newAuthor = await Author.create({
            name, 
            bio,
            birthdate
        })

        res.status(201).json({message: "Author created successfully"})
    } catch (error) {
        console.log(error)
        res.status(500).send(error)
    }
}



const getAuthors = async(req,res)=>{
    try {
        let myAuthors = await Author.find();

        if (!myAuthors || myAuthors.length == 0) {
            return res.status(404).json({message:"No authors found"});
        }

        res.status(200).json(myAuthors)

    } catch (error) {
        res.status(500).json({message:"Error while fetching authors"});
        console.log(error)
        
    }
}

const getOneAuthor = async (req,res)=>{
    try {
        let {id} = req.params;
        
        let oneAuthor = await Author.findById(id);

        if (!oneAuthor) {
            return res.status(404).json({message:"Author not found."})
        }

        res.status(200).json(oneAuthor)

    } catch (error) {
        res.status(500).json({message:"Error while fetching author"});
        console.log(error)
    }
}


// const addBook = async (req,res)=>{
//     try {
//         let {title, isbn, published_date, author} = req.body;

//         if (!isbn) {
//             return res.status(400).json({message: "All fields are required!"})
//         }

//         let checkAuthor = await Author.findById(author)

//         if (!checkAuthor) {
//             return res.status(404).json({message:"Author not found"})
//         }

//         let newBook = await Book.create({
//             title,
//             isbn,
//             published_date,
//             author,
//         })

//         res.status(201).json({message: "Book created successfully"})
//     } catch (error) {
//         console.log(error)
//         res.status(500).send(error)
//     }
// }



const putOneAuthor = async (req,res)=>{
    try {
        let {id} = req.params;
        let newData = req.body
        
        let oneAuthor = await Author.findByIdAndUpdate(id, newData, {new:true});

        if (!oneAuthor) {
            return res.status(404).json({message:"Author not found."})
        }

        res.status(200).json({message: "Author updated successfully"})

    } catch (error) {
        res.status(500).json({message:"Error while fetching Author"});
        console.log(error)
    }
}


const delAuthor = async (req,res)=>{
    try {
        let {id} = req.params;

        let oneAuthor = await Author.findByIdAndDelete(id);

        if (!oneAuthor) {
            return res.status(404).json({message: "Author not found"});
        }

        res.status(200).json({message: "Author deleted successfully"});


    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Error deleting author"});
    }
}


export {
    addAuthor,
    getAuthors,
    getOneAuthor,
    putOneAuthor,
    delAuthor
}