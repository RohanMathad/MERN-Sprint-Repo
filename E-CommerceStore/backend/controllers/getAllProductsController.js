import { Product } from "../models/index.js"

export const getAllProducts= async (req,res)=> {
    try {
        const products =await Product.findAll({
            order : [['createdAt', 'DESC']]
        });
        return res.status(200).json({products})
    } catch (error) {
        console.log('getAllProducts error =======> ', error)
        return res.status(500).json({message :'failed to fetch products!!', error :error.message})
    }
}