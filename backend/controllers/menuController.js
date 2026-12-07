
const menuItems = require("../data/menuData");

// Get all menu items
const getAllMenuItems = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Menu items fetched successfully",
    totalItems: menuItems.length,
    data: menuItems
  });
};

// Get single menu item by ID
const getMenuItemById = (req, res) => {
  const id = Number(req.params.id);

  const item = menuItems.find((menu) => menu.id === id);

  if (!item) {
    return res.status(404).json({
      success: false,
      message: "Menu item not found"
    });
  }

  res.status(200).json({
    success: true,
    data: item
  });
};

// Update menu item price
const updateMenuPrice = (req, res) => {
  const id = Number(req.params.id);
  const { price } = req.body;

  const item = menuItems.find((menu) => menu.id === id);

  if (!item) {
    return res.status(404).json({
      success: false,
      message: "Menu item not found"
    });
  }

  if (typeof price !== "number" || price < 0) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid price"
    });
  }

  item.price = price;

  res.json({
    success: true,
    message: "Menu price updated successfully",
    data: item
  });
};
module.exports = {
  getAllMenuItems,
  getMenuItemById,
  updateMenuPrice
};
