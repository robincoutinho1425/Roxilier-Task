const { User, Store, Rating } = require('../models');
const { Sequelize, Op } = require('sequelize');
const sequelize = require('../config/db');

const addStore = async (req, res) => {
    const { name, email, address, ownerEmail } = req.body;
    try {
        const owner = await User.findOne({ where: { email: ownerEmail, role: 'STORE_OWNER' } });
        if (!owner) {
            return res.status(404).json({ message: 'Store owner not found with this email' });
        }

        const store = await Store.create({
            name,
            email,
            address,
            owner_id: owner.id
        });
        res.status(201).json(store);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addUser = async (req, res) => {
    const { name, email, password, address, role } = req.body;
    try {
        const userExists = await User.findOne({ where: { email } });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = await User.create({ name, email, password, address, role });
        res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.count();
        const totalStores = await Store.count();
        const totalRatings = await Rating.count();
        res.json({ totalUsers, totalStores, totalRatings });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getUsers = async (req, res) => {
    const { sort, role, search } = req.query;
    try {
        let where = {};
        if (role) where.role = role;
        if (search) {
            where[Op.or] = [
                { name: { [Op.like]: `%${search}%` } },
                { email: { [Op.like]: `%${search}%` } }
            ];
        }

        let order = [['created_at', 'DESC']];
        if (sort) {
            const [field, direction] = sort.split(':');
            order = [[field, direction.toUpperCase()]];
        }

        const users = await User.findAll({
            where,
            order,
            attributes: ['id', 'name', 'email', 'address', 'role', 'created_at']
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getStores = async (req, res) => {
    const { sort, search } = req.query;
    try {
        let where = {};
        if (search) {
            where[Op.or] = [
                { name: { [Op.like]: `%${search}%` } },
                { address: { [Op.like]: `%${search}%` } }
            ];
        }

        let order = [['created_at', 'DESC']];
        if (sort) {
            const [field, direction] = sort.split(':');
            order = [[field, direction.toUpperCase()]];
        }

        const stores = await Store.findAll({
            where,
            order,
            attributes: [
                'id', 'name', 'email', 'address', 'created_at',
                [Sequelize.fn('AVG', Sequelize.col('ratings.rating')), 'averageRating']
            ],
            include: [{
                model: Rating,
                as: 'ratings',
                attributes: []
            }],
            group: ['Store.id']
        });
        res.json(stores);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getUserDetails = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: ['id', 'name', 'email', 'address', 'role', 'created_at']
        });

        if (!user) return res.status(404).json({ message: 'User not found' });

        let details = { ...user.toJSON() };

        if (user.role === 'STORE_OWNER') {
            const store = await Store.findOne({
                where: { owner_id: user.id },
                attributes: [
                    [Sequelize.fn('AVG', Sequelize.col('ratings.rating')), 'averageRating']
                ],
                include: [{
                    model: Rating,
                    as: 'ratings',
                    attributes: []
                }],
                group: ['Store.id']
            });
            details.averageRating = store ? store.getDataValue('averageRating') : 0;
        }

        res.json(details);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { addStore, addUser, getDashboardStats, getUsers, getStores, getUserDetails };
