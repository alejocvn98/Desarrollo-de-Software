import evento from '../modelo/evento.js';
import { Op } from 'sequelize';

async function getAll() {
    return await evento.findAll();
}


async function getByLugar(lugar) {
    return await evento.findAll({
        where: {
            lugar: { [Op.like]: `${lugar}%` }
        }
    });
}


export default {
    getAll,
    getByLugar
};