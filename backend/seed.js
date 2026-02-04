const sequelize = require('./src/config/db');
const { User, Store } = require('./src/models');
const bcrypt = require('bcryptjs');

const seed = async () => {
    try {
        await sequelize.sync({ force: true });
        console.log('Database cleared and synced.');

        // Create Admin
        const admin = await User.create({
            name: 'System Adminstrator User',
            email: 'admin@example.com',
            password: 'Password@123', // Will be hashed by hook
            address: 'System Headquarters, Central City',
            role: 'ADMIN'
        });
        console.log('Admin created: admin@example.com / Password@123');

        // Create a Store Owner
        const owner = await User.create({
            name: 'John Store Owner Professional',
            email: 'owner@example.com',
            password: 'Password@123',
            address: 'Main Street, Store Building',
            role: 'STORE_OWNER'
        });
        console.log('Store Owner created: owner@example.com / Password@123');

        // Create a Store
        await Store.create({
            name: 'Tech Haven Electronics',
            email: 'contact@techhaven.com',
            address: 'Digital Park, Block A',
            owner_id: owner.id
        });
        console.log('Sample store created');

        // Create a Normal User
        await User.create({
            name: 'Sample Normal User Regular',
            email: 'user@example.com',
            password: 'Password@123',
            address: 'Apartment 42, Blue Street',
            role: 'USER'
        });
        console.log('Normal User created: user@example.com / Password@123');

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seed();
