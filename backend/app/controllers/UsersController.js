import jsonwebtoken from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import User from '../models/usersModel.js';

// crear usuario
export const registerUser = async (req, res) => {
    try {
        const {id, name, email, password } = req.body;
        // Verificar si el usuario ya existe
        const existingUser = await User.findOne({ where: { email, id } });
        if (existingUser) {
            return res.status(400).json({ message: 'El usuario ya existe' });
        }
        // Encriptar la contraseña
        const hashedPassword = await bcrypt.hash(password, 10);
        // Crear el nuevo usuario
        const newUser = await User.create({
            id,
            name,
            email,
            password: hashedPassword 
        });
        //------------------------ respuesta de exito -------------------------
        res.status(201).json({ message: 'Usuario registrado exitosamente', user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email}});
    }catch (error) {
        console.error('Error al registrar usuario:', error);
        res.status(500).json({ message: 'Error al registrar usuario' });
    }
};

// obtener todos los usuarios
export const getAllusers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] },
            order: [['createdAt', 'DESC']]
        });

        if(users.length === 0){
            return res.status(404).json({ message: 'No se encontraron datos'});
        }
        res.status(200).json({ users });
    } catch (error) {
        console.error('Error al obtener usuarios:', error);
        res.status(500).json({ message: 'Error al obtener usuarios' });
    }
}

// Obtener un usuario por ID
export const getUserItem = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id, {
            attributes: { exclude: ['password']}
        });

        if(!user){
            return res.status(404).json({ message: 'Usuario no encontrado'});
        }

        res.status(200).json(user);
    }
    catch (error) {
        console.error('Error al obtener usuario:', error);
        res.status(500).json({ message: 'Error al obtener usuario' });
    }
}
//actuazlizar datos del usuario
export const updateUser = async (req, res) => {
    try {
        const {id} = req.params;
        const { name, email, IsActive } = req.body;
        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        if (name) user.name = name;
        if (IsActive) user.IsActive = IsActive;

        if (email && email !== user.email) {
            const existEmail = await User.findOne({ where: { email } });
            if (existEmail) {
                return res.status(400).json({ message: 'El correo ya está en uso' });
            }
            user.email = email;
        }
        await user.save();
        res.status(200).json({ message: 'Usuario actualizado exitosamente', user: {
            id: user.id,
            name: user.name,
            email: user.email,
            IsActive: user.IsActive
        }});

    } catch (error) {
            console.error('Error al actualizar los datos', error);
            res.status(500).json({ message: 'Error al actualizar los datos' });
    }
}
// actualizar password
export const updatePassword = async (req, res) => {
    try {
        const { id } = req.params;
        const { oldPassword, newPassword } = req.body;

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Contraseña incorrecta' });
        }

        const hashedNewPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedNewPassword;
        await user.save();
        res.status(200).json({ message: 'Contraseña actualizada exitosamente' });

    } catch (error) {
        console.error('Error al actualizar contraseña:', error);
        res.status(500).json({ message: 'Error al actualizar contraseña' });
    }
}    

// eliminar usuario
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        user.IsActive = false;
        await user.save();
        res.status(200).json({ message: 'Usuario eliminado exitosamente' });
    } catch (error) {
            console.error('Error al eliminar usuario:', error);
            res.status(500).json({ message: 'Error al eliminar usuario' });
    }
}

// Login de usuario

export const loginUser = async (req, res) => {
    try{
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: 'Credenciales incorrectas' });
        }
        
        const token = jsonwebtoken.sign({
            id: user.id,
            email: user.email,
            privilege: user.privilege
        }, process.env.JWT_SECRET, { expiresIn: '1h' }
    );

    return res.status(200).json({
        message: 'Inicio de sesión exitoso',
        token, user: {
            id: user.id,
            name: user.name,
            email: user.email}
        });
    
    } catch (error) {
        console.error('Error al iniciar sesión:', error);
        res.status(500).json({ message: 'Error al iniciar sesión' });
    }
}