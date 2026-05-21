const bcrypt = require("bcryptjs");
const User = require("../models/User");

const getUserById = async (id) => {
  return User.findById(id).select("-password");
};

const listUsers = async () => {
  return User.find().select("-password");
};

const updateUser = async (id, updates) => {
  if (updates.password) {
    updates.password = await bcrypt.hash(updates.password, 12);
  }

  return User.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  }).select("-password");
};

const removeUser = async (id) => {
  return User.findByIdAndDelete(id);
};

module.exports = {
  getUserById,
  listUsers,
  updateUser,
  removeUser,
};
