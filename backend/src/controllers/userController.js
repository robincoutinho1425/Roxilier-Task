const { Store, Rating, User } = require('../models');
const { Sequelize, Op } = require('sequelize');

const getAllStores = async (req, res) => {
    const { search } = req.query;
    try {
        let where = {};
        if (search) {
            where[Op.or] = [
                { name: { [Op.like]: `%${search}%` } },
                { address: { [Op.like]: `%${search}%` } }
            ];
        }

        const stores = await Store.findAll({
            where,
            attributes: [
                'id', 'name', 'email', 'address',
                [Sequelize.fn('AVG', Sequelize.col('ratings.rating')), 'averageRating']
            ],
            include: [
                {
                    model: Rating,
                    as: 'ratings',
                    attributes: []
                },
                {
                    model: Rating,
                    required: false,
                    where: { user_id: req.user.id },
                    attributes: ['rating'],
                    as: 'userRating'
                }
            ],
            group: ['Store.id', 'userRating.id']
        });

        res.json(stores);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const rateStore = async (req, res) => {
    const { store_id, rating } = req.body;
    const user_id = req.user.id;

    try {
        const existingRating = await Rating.findOne({ where: { user_id, store_id } });

        if (existingRating) {
            existingRating.rating = rating;
            await existingRating.save();
            return res.json({ message: 'Rating updated', rating: existingRating });
        }

        const newRating = await Rating.create({ user_id, store_id, rating });
        res.status(201).json({ message: 'Rating submitted', rating: newRating });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getAllStores, rateStore };
