const { validationResult } = require("express-validator");
const secureDataService = require("../services/secureDataService");

const validateRequest = (req) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = new Error("Validation failed");
    error.statusCode = 422;
    error.details = errors.array();
    throw error;
  }
};

const createSecureData = async (req, res, next) => {
  try {
    validateRequest(req);
    const record = await secureDataService.createSecureRecord(
      req.user.id,
      req.body,
    );

    res.status(201).json({
      success: true,
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

const listSecureData = async (req, res, next) => {
  try {
    const records = await secureDataService.getSecureRecordsForUser(
      req.user.id,
    );

    res.status(200).json({
      success: true,
      results: records.length,
      data: records,
    });
  } catch (error) {
    next(error);
  }
};

const getSecureData = async (req, res, next) => {
  try {
    const record = await secureDataService.getSecureRecordById(
      req.params.id,
      req.user.id,
    );

    if (!record) {
      const error = new Error("Secure record not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

const updateSecureData = async (req, res, next) => {
  try {
    validateRequest(req);
    const record = await secureDataService.updateSecureRecord(
      req.params.id,
      req.user.id,
      req.body,
    );

    if (!record) {
      const error = new Error("Secure record not found or not owned by user");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

const deleteSecureData = async (req, res, next) => {
  try {
    const record = await secureDataService.deleteSecureRecord(
      req.params.id,
      req.user.id,
    );

    if (!record) {
      const error = new Error("Secure record not found or not owned by user");
      error.statusCode = 404;
      throw error;
    }

    res.status(204).json({ success: true, data: null });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSecureData,
  listSecureData,
  getSecureData,
  updateSecureData,
  deleteSecureData,
};
