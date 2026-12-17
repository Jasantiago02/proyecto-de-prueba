import express from 'express';
import { verifyToken, verifyAdmmin } from '../middleware/authMiddleware.js';
import {registerUser, 
        getAllusers, 
        getUserItem, 
        updateUser, 
        updatePassword, 
        deleteUser, 
        loginUser} from '../controllers/UsersController.js'

const router = express.Router();
router.post('/register', verifyToken, verifyAdmmin, registerUser); 
router.post('/login', loginUser);
//---------------------
router.get('/',verifyToken, verifyAdmmin, getAllusers);          
router.get('/:id', verifyToken, getUserItem);       
router.put('/:id', verifyToken, updateUser);        
router.delete('/:id', verifyToken, verifyAdmmin, deleteUser);
//----------------------
router.patch('/:id/password',verifyToken, updatePassword);

export default router