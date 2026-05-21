const SecureRecord = require("../models/SecureRecord");

const createSecureRecord = async (ownerId, payload) => {
  return SecureRecord.create({ owner: ownerId, ...payload });
};

const getSecureRecordsForUser = async (ownerId) => {
  return SecureRecord.find({ owner: ownerId }).sort({ createdAt: -1 });
};

const getSecureRecordById = async (id, ownerId) => {
  return SecureRecord.findOne({ _id: id, owner: ownerId });
};

const updateSecureRecord = async (id, ownerId, updates) => {
  return SecureRecord.findOneAndUpdate({ _id: id, owner: ownerId }, updates, {
    new: true,
    runValidators: true,
  });
};

const deleteSecureRecord = async (id, ownerId) => {
  return SecureRecord.findOneAndDelete({ _id: id, owner: ownerId });
};

module.exports = {
  createSecureRecord,
  getSecureRecordsForUser,
  getSecureRecordById,
  updateSecureRecord,
  deleteSecureRecord,
};
