import { Order, User } from "../models/index.js"


export const  getOrders = async (req, res) => {
    try {

        const orders = await Order.findAll({
            where :req.user.role === 'admin' ? {} : { userId : req.user.id},
            include : {
                model:User,
                as:'user',
                attributes :['id', 'name', 'email']
            },
            order : [['createdAt', 'DESC']]
        })
        return res.status(200).json({orders})
        
    } catch (error) {
        console.log('getOrders orror => ', error)
        return res.status(500).json({message : 'failed to fetch orders!'})
    }
}