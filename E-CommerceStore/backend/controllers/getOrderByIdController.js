import { Order, OrderItem, Product } from "../models/index.js"


export const getOrderById = async (req, res)=> {
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message : 'invalid order id request'});
        }

        const order = await Order.findOne({
            where : {
                id : id,
            }
        })
        if(!order){
            return res.status(404).json({message : 'order not found'})
        }

        if(req.user.role !== 'admin' && order.userId !==req.user.id){
            return res.status(403).json({message : 'access not allowed'})
        }

        const items = await OrderItem.findAll({
            where : {orderId : order.id},
            include : {
                model : Product,
                as :'product',
                attributes : ['id','name', 'imageUrl']
            }
        })

        return res.status(200).json({ order, items});
        
    } catch (error) {
        console.log(`getOrderby Id error ---------> ${error}`)
        return res.status(500).json({message : 'failed to get bill'})
    }
}