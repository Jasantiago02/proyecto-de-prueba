import express from 'express';
import {verifyToken} from '../middleware/authMiddleware.js'
import {createHouse, getAllHouses, UpdateHouse, getHouseItem, DeleteHouse} from '../controllers/HousesController.js';

const router = express.Router();

router.post('/register-sale', verifyToken, createHouse);
router.get('/', verifyToken, getAllHouses);
router.get('/:id', verifyToken, getHouseItem); // Ruta para obtener por ID
router.patch('/:id', verifyToken, UpdateHouse);
router .delete('/:id', verifyToken, DeleteHouse);

export default router;