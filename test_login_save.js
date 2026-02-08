const User = require('./models/user');
const bcrypt = require('bcryptjs');

async function test() {
    try {
        const email = 'demo@example.com';
        const password = 'password123';
        const user = await User.findOne({ where: { email } });
        console.log('User found:', user.email);

        console.log('Comparing password...');
        const isMatch = await user.comparePassword(password);
        console.log('Password match:', isMatch);

        user.lastLogin = new Date();
        console.log('Saving user lastLogin...');
        await user.save();
        console.log('Saved successfully');
        process.exit(0);
    } catch (err) {
        console.error('FAILED:', err);
        process.exit(1);
    }
}

test();
