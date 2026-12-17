import {DataTypes} from "sequelize";
import sequelize from "../config/database.js";

const User = sequelize.define('User',{
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: false
    },
    name:{
        type: DataTypes.STRING,
        allowNull: false
    },
    email:{
        type: DataTypes.STRING,
        allowNull: false
    },
    password:{
        type: DataTypes.STRING,
        allowNull: false
    },
    privilege:{
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'Vendedor'
    },
    IsActive:{
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('NOW()'),
        allowNull: false
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('NOW()'),
        allowNull: false
    }
    },
    {
        timestamps: false
    });

    export default User;