import bcrypt from 'bcrypt';
import House from '../models/housesModel.js';
import  User from '../models/usersModel.js';

export const createHouse = async (req, res) => {
    try {
        const { address, price, sellerId } = req.body;

        if (!address || !price || !sellerId) {
            return res.status(400).json({ message: 'Faltan campos obligatorios' });
        }

        const seller = await User.findByPk(sellerId);
        if(!seller || !seller.IsActive){
            return res.status(400).json({ message: 'El vendedor no está activo o no esta autorizado' });
        }

        const newHouse = await House.create({
            address,
            price,
            status: 'disponible',
            sellerId
        });

        return res.status(201).json({message: 'Inmueble registrado exitosamente para la venta', house: newHouse});

    } catch (error) {
        console.error('Error al crear la casa:', error);
        res.status(500).json({ message: 'Error al crear la casa' });
    }
}

// obtener todos los inmuebles
export const getAllHouses = async (req, res) => {
    try{
        const houses = await House.findAll({
            include: {
                model: User,
                attributes: ['id', 'name', 'email']
            }, 
            order : [['createdAt', 'DESC']]
        });

        if(houses.length === 0){
            return res.status(404).json({ message: 'No se encontraron inmuebles' });
        }
        return res.status(200).json(houses);
    } catch (error) {
        console.error('Error al obtener los inmuebles:', error);
        return res.status(500).json({ message: 'Error al obtener los inmuebles' });
    }
}

// obtener datos de un inmueble por id
export const getHouseItem = async (req, res) => {
    try{
        const {id} = req.params;
        const house = await House.findByPk(id);
        
        if(!house){
            return res.status(404).json({message: 'No se encontro el inmueble'});
        }

        return res.status(200).json(house);

    } catch(error){
        console.error('Error al obtener el inmueble');
        return res.status(500).json({ message: ' Error al obtener el inmueble'});
    }
}

// Editar venta de inmueble
export const UpdateHouse = async (req, res) => {
    try {
        const { id } = req.params;
        const { address, price, status } = req.body;
        const house = await House.findByPk(id);

        if (!house) {
            return res.status(404).json({ message: 'Inmueble no encontrado' });
        }

        if (address) house.address = address;
        if (price) house.price = price;
        if (status) house.status = status;
        await house.save();

        return res.status(200).json({ message: 'Inmueble actualizado exitosamente', house });
    } catch (error) {
        console.error('Error al actualizar la casa:', error);
        res.status(500).json({ message: 'Error al actualizar la casa' });
    }
}

// eliminar venta
export const DeleteHouse = async (req, res) => {
    try {
    const { id } = req.params;

    const house = await House.findByPk(id);

    if (!house) {
      return res.status(404).json({ message: 'Inmueble no encontrado' });
    }

    await house.destroy();

    res.status(200).json({ 
      message: 'Inmueble eliminado permanentemente de la base de datos' 
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al intentar eliminar el inmueble' });
  }
}
