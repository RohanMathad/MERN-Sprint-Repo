import { Product } from "../models/index.js"

export const updateProduct= async (req,res) => {
    try {
        const {id} = req.params;
        const {name,description, price, stock,imageUrl} = req.body

        const product =await Product.findOne({
            where : {
                id
            }
        });
        if(!product){
            return res.status(404).json({message : `product not found!!`})
        }

        await product.update({
            name :name ?? product.name,
            description : description ?? product.description,
            price: price ?? product.price,
            stock :stock ?? product.stock,
            imageUrl : imageUrl ?? product.imageUrl
        })

        return res.status(200).json({
            message : 'product updated!!!!!!',
            product
        })
    } catch (error) {
        console.log('updateProduct error =======> ', error)
        return res.status(500).json({message :'failed to update product!!', error :error.message})
    }
}