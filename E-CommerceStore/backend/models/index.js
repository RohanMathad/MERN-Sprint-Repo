import { User } from "./User.js";
import { Product } from "./Product.js";
import { Order } from "./Order.js";
import { OrderItem } from "./OrderItem.js";

User.hasMany(Order, {foreignKey: 'userId', as  : 'orders'})
Order.belongsTo(User,{foreignKey : 'userId',as:'user'})

Order.hasMany(OrderItem,{foreignKey:'orderId',as:'items'})
OrderItem.belongsTo(Order,{ foreignKey: 'orderId',as: 'order'});

Product.hasMany(OrderItem,{  foreignKey: 'productId'});
OrderItem.belongsTo(Product, { foreignKey:'productId',as: 'product'})

export {User,Product, Order, OrderItem}