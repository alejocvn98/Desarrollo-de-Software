import { Sequelize } from 'sequelize';


const sequelize = new Sequelize('reservas', '', '',{
    dialect: 'sqlite',
    storage: './datos.db',
    logging: false,
});

export default sequelize;