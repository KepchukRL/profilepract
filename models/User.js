const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: "database.sqlite", 
  });

const User = sequelize.define('User', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    profilePic: {
        type: DataTypes.STRING,
        allowNull: true
    }
});

sequelize.sync();

module.exports = User;