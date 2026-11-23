import { Order, OrderItem, Product } from "../models/index.js"


export const placeOrder = async (req, res) => {
    try {

        const {items} = req.body;
        const userId = req.user.id

        if(!items || items.length === 0){
            return res.status(400).json({message  : 'cart is empty!!  '})
        }

        let totalAmt = 0
        const validItems = []

        for(const item of items){
            
            if(!item?.productId || !item?.quantity || item.quantity <= 0){
                return res.status(400).json({message : 'invalid product/qty listed!!'})
            }

            const product = await Product.findOne({
                where : {
                    id : item.productId
                }
            })

            if(!product){
                return res.status(404).json({message  :`product not found!!`})
            }

            if(product.stock < item.quantity){
                return res.status(400).json({message : 'not in stock!!'})
            }

            const price = Number(product.price)
            totalAmt +=  price * item.quantity;

            validItems.push({
                product,
                quantity : item.quantity,
                price
            })
        }

        const order = await Order.create({
            userId,
            totalAmount : totalAmt.toFixed(2),
            status : 'completed'
        })

        for(let item of validItems){
            await OrderItem.create({
                orderId : order.id,
                productId  : item.product.id,
                quantity : item.quantity,
                priceAtPurchase : item.price
            })

            await item.product.update({
                stock :item.product.stock - item.quantity
            })
        }

        return res.status(201).json({
            message : 'order created successfully!!!',
            orderId : order.id,
            totalAmt : order.totalAmt
        })
        
    } catch (error) {
        console.log(`error on the placeOrderController ${error}`)
        return res.status(500).json({message : 'failed to place order!1'})
    }
}