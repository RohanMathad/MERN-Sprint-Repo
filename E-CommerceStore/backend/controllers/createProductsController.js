import { Product } from '../models/index.js'

export const createProduct =async (req,res) => {
    try {
        const {name, description,price, stock,imageUrl} = req.body

        if(!name || !description || !price || !imageUrl){
            return res.status(400).json({message : `all product feilds are required!!!!!!`});
        }

        const product = await Product.create({
            name,
            description,
            price :price,
            stock : stock || 0,
            imageUrl :imageUrl
        })

        return res.status(201).json({
            message :'product created!!!!!!',
            product
        })
    } catch (error) {
        console.log('createProduct error =======> ', error)
        return res.status(500).json({message : 'failed to create product!!', error :error.message})
    }
}