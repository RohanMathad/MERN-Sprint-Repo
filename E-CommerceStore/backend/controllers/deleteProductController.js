import { Product } from '../models/index.js'

export const deleteProduct = async (req,res) => {
    try {
        const {id} =req.params

        const product = await Product.findOne({
            where : {
                id
            }
        });
        if(!product){
            return res.status(404).json({message :'product not found!!'})
        }

        await product.destroy()
        return res.status(200).json({message : `product deleted!!!!!!`});
    } catch (error) {
        console.log('deleteProduct error =======> ', error)
        return res.status(500).json({message : 'failed to delete product!!', error :error.message})
    }
}