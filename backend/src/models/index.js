const User = require('./User');
const Store = require('./Store');
const Rating = require('./Rating');

// User - Store (One to Many: Store Owner has many stores)
User.hasMany(Store, { foreignKey: 'owner_id', as: 'ownedStores' });
Store.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });

// User - Rating (One to Many)
User.hasMany(Rating, { foreignKey: 'user_id' });
Rating.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Store - Rating (One to Many)
Store.hasMany(Rating, { foreignKey: 'store_id', as: 'ratings' });
Rating.belongsTo(Store, { foreignKey: 'store_id', as: 'store' });

module.exports = {
    User,
    Store,
    Rating,
};
