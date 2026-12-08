import express from 'express'
import{ register } from '../controllers/registerController.js'
import{login } from '../controllers/loginController.js'
import{isAdmin, verifyToken } from '../middleware/authMiddleware.js';
import{getAllProducts } from '../controllers/getAllProductsController.js';
import{createProduct } from '../controllers/createProductsController.js';
import{updateProduct } from '../controllers/updateProductController.js';
import{deleteProduct } from '../controllers/deleteProductController.js';
import{laceOrder } from '../controllers/placeOrderController.js';
import{getOrders } from '../controllers/getOrdersController.js';
import{getOrderById } from '../controllers/getOrderByIdController.js';
import multer from 'multer';
import { uploadImage } from '../controllers/uploadController.js';

const router = express.Router()

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
})

// auth
router.post('/auth/register', register);
router.post('/auth/login', login)

//img upload
router.post('/upload', verifyToken, isAdmin, upload.single('image'), uploadImage)


// product routes
router.get('/products', getAllProducts);
router.post('/products',verifyToken, isAdmin, createProduct)
router.put('/products/:id', verifyToken,isAdmin, updateProduct);
router.delete('/products/:id',verifyToken,isAdmin, deleteProduct)

// orders
router.post('/orders', verifyToken, placeOrder)
router.get('/orders', verifyToken,getOrders)
router.get('/orders/:id', verifyToken, getOrderById)


    
export default router