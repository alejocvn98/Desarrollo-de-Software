import sequelize from '../data/bd.js';
import { DataTypes } from 'sequelize';

const evento = await sequelize.define('evento', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
        maxLength: 30
    },
    fecha: {
        type: DataTypes.DATE,
        allowNull: false
    },
    lugar: {
        type: DataTypes.STRING,
        allowNull: false
    },
    enlace: {
        type: DataTypes.STRING,
    },
    
}, {
    timestamps: false,
    sequelize
});

export default evento;