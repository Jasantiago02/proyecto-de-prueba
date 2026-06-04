import {DataTypes} from "sequelize";
import sequelize from "../config/database.js";

const House = sequelize.define('House',{
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    address:{
        type: DataTypes.TEXT,
        allowNull: false
    },
    price:{
        type: DataTypes.DECIMAL(12,2),
        allowNull: false
    },
    status:{
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'disponible'
    },
    sellerId:{
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Users',
            key: 'id'
        }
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

export default House;
