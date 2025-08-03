const { getDB } = require('../db/connect');

const usersCollection = () => getDB().collection('users');

const getAllUsers = async (req, res) => {
  try {
    const users = await usersCollection().find().toArray();
    res.send(users);
  } catch (err) {
    res.status(500).send({ error: 'Failed to fetch users' });
  }
};

const createUser = async (req, res) => {
  try {
    const userData = req.body;

    const existingUser = await usersCollection().findOne({ email: userData.email });

    if (existingUser) {
      return res.status(409).send({ message: 'User already exists' });
    }

    const result = await usersCollection().insertOne(userData);
    res.status(201).send(result);
  } catch (err) {
    res.status(500).send({ error: 'Failed to create user' });
  }
};

module.exports = { getAllUsers, createUser };