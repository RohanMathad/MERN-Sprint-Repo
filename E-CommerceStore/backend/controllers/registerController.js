import { User } from "../models/index.js"
import bcrypt from 'bcryptjs'


export const register= async (req,res) => {
    try {
        const {name, email,password} = req.body

        if(!name || !email || !password){
            return res.status(400).json({message :`all feilds are required!!!!!!!!`});
        }

        const existingUser =await User.findOne({where : {email : email}});
        if(existingUser){
            return res.status(400).json({message :`${email} is already registered, use another one!`})
        }
        const hashedPassword = await bcrypt.hash(password,10);

        const newUser =await User.create({
            name,
            email,
            password : hashedPassword,
            role : 'user'
        })

        return res.status(200).json({
            message :'registered user!!!!!!',
            user : {
                id:newUser.id,
                name :newUser.name,
                email : newUser.email,
                role :newUser.role
            }
        })

    } catch (error) {
        console.log('register error =======> ', error)
        return res.status(500).json({message : 'Server error', error :error.message})
    }
}