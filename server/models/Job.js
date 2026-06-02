const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Job = sequelize.define('Job', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    company: {
        type: DataTypes.STRING,
        allowNull: false
    },
    location: {
        type: DataTypes.STRING,
        allowNull: false
    },
    salary: {
        type: DataTypes.STRING
    },
    requirements: {
        type: DataTypes.JSON,
        defaultValue: []
    },
    deadline: {
        type: DataTypes.DATE
    },
    postedBy: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    }
});

Job.belongsTo(User, { as: 'recruiter', foreignKey: 'postedBy' });
User.hasMany(Job, { foreignKey: 'postedBy' });

module.exports = Job;
