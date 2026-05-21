const express = require("express");
const { body } = require("express-validator");
const secureDataController = require("../controllers/secureDataController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authMiddleware.protect);

router.get("/", secureDataController.listSecureData);
router.post(
  "/",
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("data").trim().notEmpty().withMessage("Secure data is required"),
    body("description").optional().isString(),
    body("tags").optional().isArray(),
    body("isEncrypted").optional().isBoolean(),
  ],
  secureDataController.createSecureData,
);
router.get("/:id", secureDataController.getSecureData);
router.patch(
  "/:id",
  [
    body("title")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Title cannot be empty"),
    body("data")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Secure data cannot be empty"),
    body("description").optional().isString(),
    body("tags").optional().isArray(),
    body("isEncrypted").optional().isBoolean(),
  ],
  secureDataController.updateSecureData,
);
router.delete("/:id", secureDataController.deleteSecureData);

module.exports = router;
