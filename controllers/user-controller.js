const userModel = require('../models/user-model');

const getUsers = async (req, res) => {
  res.json(await userModel.listAll());
};

const getUserById = async (req, res) => {
  const user = await userModel.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json(user);
};

const postUser = async (req, res) => {
  const { username, password, email, user_level_id } = req.body;
  if (!username || !password || !email) {
    return res
      .status(400)
      .json({ message: 'username, password and email are required' });
  }
  const id = await userModel.add({ username, password, email, user_level_id });
  res
    .status(201)
    .json({ message: 'User added', user: await userModel.findById(id) });
};

const putUser = async (req, res) => {
  const { username, email } = req.body;
  if (username === undefined && email === undefined) {
    return res.status(400).json({ message: 'username or email is required' });
  }
  if (!(await userModel.findById(req.params.id))) {
    return res.status(404).json({ message: 'User not found' });
  }
  await userModel.update(req.params.id, { username, email });
  res.json({
    message: 'User updated',
    user: await userModel.findById(req.params.id)
  });
};

const deleteUser = async (req, res) => {
  if (!(await userModel.findById(req.params.id))) {
    return res.status(404).json({ message: 'User not found' });
  }
  await userModel.remove(req.params.id);
  res.json({ message: 'User deleted' });
};

module.exports = { getUsers, getUserById, postUser, putUser, deleteUser };