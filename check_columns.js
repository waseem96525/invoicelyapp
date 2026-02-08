const { sequelize } = require('./config/db');
const User = require('./models/user');

async function check() {
    try {
        await sequelize.authenticate();
        console.log('Connected');
        const columns = await sequelize.getQueryInterface().describeTable('Users');
        console.log('Columns:', Object.keys(columns));
        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

check();
