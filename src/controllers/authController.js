const { validationResult } = require("express-validator");
const authService = require("../services/authService");

const handleValidation = (req) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const error = new Error("Validation failed");
    error.statusCode = 422;
    error.details = errors.array();
    throw error;
  }
};

const register = async (req, res, next) => {
  try {
    handleValidation(req);
    const authPayload = await authService.registerUser(req.body);

    res.status(201).json({
      success: true,
      data: authPayload,
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    handleValidation(req);
    const authPayload = await authService.authenticateUser(req.body);

    res.status(200).json({
      success: true,
      data: authPayload,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
};
