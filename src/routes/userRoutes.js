const express = require("express");
const { body } = require("express-validator");
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authMiddleware.protect);

router.get("/me", userController.getCurrentUser);
router.get("/", authMiddleware.restrictTo("admin"), userController.listUsers);
router.get("/:id", authMiddleware.restrictTo("admin"), userController.getUser);
router.patch(
  "/:id",
  authMiddleware.restrictTo("admin"),
  [
    body("name")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Name cannot be empty"),
    body("email").optional().isEmail().withMessage("Valid email is required"),
    body("password")
      .optional()
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters long"),
    body("role")
      .optional()
      .isIn(["user", "admin"])
      .withMessage("Role must be user or admin"),
  ],
  userController.updateUser,
);
router.delete(
  "/:id",
  authMiddleware.restrictTo("admin"),
  userController.deleteUser,
);

module.exports = router;
