
const express = require("express");

const router = express.Router();

const {
  getAllMenuItems,
  getMenuItemById,
  updateMenuPrice
} = require("../controllers/menuController");

// GET all menu items
router.get("/", getAllMenuItems);

// GET single menu item
router.get("/:id", getMenuItemById);

// UPDATE menu item price
router.put("/:id", updateMenuPrice);

module.exports = router;
