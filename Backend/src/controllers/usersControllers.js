const { loadData } = require("../data/data");

const getAllUsers = async (req, res) => {
  const data = await loadData();
  res.status(200).json({ data });
};
const getUserById = async (req, res) => {
  const data = await loadData();
  const id = parseInt(req.params.id);
  const user = data.find(u => u.id === id)
  if(!user)
    res.status(404).json({message:`Not found User with id : ${id}`})
  res.status(200).json({data})
};

const createUser = async (req, res) => {
  // const data = await loadData();
  // res.status(200).json({data})
  res.status(200).json({ message: "Hi." });
};
const updateUser = async (req, res) => {
  // const data = await loadData();
  // res.status(200).json({data})
  res.status(200).json({ message: "Hi." });
};
const deleteUser = async (req, res) => {
  // const data = await loadData();
  // res.status(200).json({data})
  res.status(200).json({ message: "Hi." });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
