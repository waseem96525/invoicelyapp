const { sequelize } = require('./config/db');
const User = require('./models/user');
const Product = require('./models/product');
const Invoice = require('./models/invoice');

const seedDatabase = async () => {
    try {
        // 1. Clear database (Warning: This deletes all data!)
        await sequelize.sync({ force: true });
        console.log('🗑️ Database cleared.');

        // 2. Create Demo User
        const user = await User.create({
            name: 'Demo Admin',
            email: 'demo@example.com',
            password: 'demo123', // Will be hashed by hooks
            businessName: 'Apex Inventory Solutions',
            phone: '9876543210'
        });
        console.log('👤 Demo user created.');

        console.log('\n🚀 Database cleaned! Only demo user exists.');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error clearing database:', error);
        process.exit(1);
    }
};

seedDatabase();
