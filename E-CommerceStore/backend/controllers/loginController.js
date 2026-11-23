import { User } from "../models/index.js"
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'



export const login= async (req, res)=>{
    try {
        const {email,password} = req.body
        if(!email || !password){
            return res.status(400).json({message : `email and password both required!!!!!`})
        }

        const user = await User.findOne({where :{email : email}})
        if(!user){
            return res.status(401).json({message : 'email not registered!!'})
        }

        const verifyUserPassword = await bcrypt.compare(password, user.password)
        if(!verifyUserPassword){
            return res.status(401).json({message :'invalid password!!'})
        }

        const token = jwt.sign(
            {id :user.id, role : user.role},
            process.env.JWT_SECRET,
            { expiresIn :'1d'}
        )

        return res.status(200).json({
            success : true,
            message :'Login Successfull',
            token,
            data : {
                id :user.id, 
                name:user.name,
                role :user.role
            }
        })

    } catch (error) {
        console.log('login error =======> ', error)
        return res.status(500).json({success : false ,  message : 'Server errror during login!!'})
    }
}