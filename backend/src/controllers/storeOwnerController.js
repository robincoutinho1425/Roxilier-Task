const { Store, Rating, User } = require('../models');
const { Sequelize } = require('sequelize');

const getStoreOwnerDashboard = async (req, res) => {
    try {
        const store = await Store.findOne({ where: { owner_id: req.user.id } });
        if (!store) {
            return res.status(404).json({ message: 'Store not found for this owner' });
        }

        const stats = await Rating.findOne({
            where: { store_id: store.id },
            attributes: [
                [Sequelize.fn('AVG', Sequelize.col('rating')), 'averageRating'],
                [Sequelize.fn('COUNT', Sequelize.col('id')), 'totalRatings']
            ]
        });

        const raters = await Rating.findAll({
            where: { store_id: store.id },
            include: [{
                model: User,
                as: 'user',
                attributes: ['name', 'email', 'address']
            }],
            attributes: ['rating', 'created_at']
        });

        res.json({
            storeName: store.name,
            averageRating: stats.getDataValue('averageRating') || 0,
            totalRatings: stats.getDataValue('totalRatings') || 0,
            raters
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getStoreOwnerDashboard };
