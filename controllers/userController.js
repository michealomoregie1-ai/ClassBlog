import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'

const register = async (req,res)=>{
    try {
        // console.log("hii")
        // return res.send("works")
        let { firstName, lastName, email, password} = req.body;

        if ( !firstName ||!lastName || !email || !password) {
            return res.status(400).json({message: "All fields are required!"})
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        let newUser = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword
        })
        
        res.status(201).json({message: "User created successfully"})
    } catch (error) {
        console.log(error)
        res.status(500).send(error)
    }
}

const getUser = async (req,res)=>{
    try {
        let {id} = req.params;
        
        let oneUsers = await User.findById(id);

        if (!oneUsers) {
            return res.status(404).json({message:"User not found."})
        }

        res.status(200).json(oneUsers)

    } catch (error) {
        res.status(500).json({message:"Error while fetching user"});
        console.log(error)
    }
}

const postUser = async (req,res)=>{
    try {
        let {id} = req.params;
        
        let oneUser = await User.findById(id);

        if (!oneUser) {
            return res.status(404).json({message:"User not found."})
        }

        res.status(200).json(oneUser)

    } catch (error) {
        res.status(500).json({message:"Error while fetching user"});
        console.log(error)
    }
}


const putOneUser = async (req,res)=>{
    try {
        let {id} = req.params;
        let newData = req.body
        
        let oneUser = await User.findByIdAndUpdate(id, newData, {new:true});

        if (!oneUser) {
            return res.status(404).json({message:"User not found."})
        }

        res.status(200).json({message: "User updated successfully"})

    } catch (error) {
        res.status(500).json({message:"Error while fetching user"});
        console.log(error)
    }
}

const delUser = async (req,res)=>{
    try {
        let {id} = req.params;

        let oneUser = await User.findByIdAndDelete(id);

        if (!oneUser) {
            return res.status(404).json({message: "User not found"});
        }

        res.status(200).json({message: "User deleted successfully"});


    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Error deleting user"});
    }
}

const signIn = async(req,res)=>{
    try {
        let {email,password} = req.body; 

        let checkUser = await User.findOne({email})

        if (!checkUser) {
            return res.status(400).json({message: "User not found"})
        }

        let checkPassword = await bcrypt.compare(password, checkUser.password)

        if (!checkPassword) {
            return res.status(400).json({message: "Incorrect password"})
        }

        let token = jwt.sign({id: checkUser._id, role:checkUser.role}, process.env.SECRETKEY, {
            expiresIn:'1h'
        });

        res.status(200).json({message: "Login successful", token})

    } catch (error) {
        console.log(error);
        res.status(500).json({message:"internal server error"});
    }
}


export {
    register,
    signIn,
    getUser,
    putOneUser,
    postUser,
    delUser

}