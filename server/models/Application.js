const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');
const Job = require('./Job');

const Application = sequelize.define('Application', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    status: {
        type: DataTypes.ENUM('applied', 'shortlisted', 'rejected', 'hired'),
        defaultValue: 'applied'
    },
    resume: {
        type: DataTypes.STRING
    },
    appliedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    jobId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: Job,
            key: 'id'
        }
    },
    applicantId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    }
});

Application.belongsTo(Job, { foreignKey: 'jobId' });
Application.belongsTo(User, { as: 'applicant', foreignKey: 'applicantId' });
Job.hasMany(Application, { foreignKey: 'jobId' });
User.hasMany(Application, { foreignKey: 'applicantId' });

module.exports = Application;
