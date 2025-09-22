const userModel = require("./users.model");
const bcrypt = require("bcrypt");

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.findAll();
    if (!users || users.length === 0) {
      res.status(404).send("No users found");
    }
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error querying the database");
  }
};

// Get a user by ID
const getUserById = async (req, res) => {
  const userId = req.params.id;
  try {
    const user = await userModel.findById(userId);
    if (!user || user.length === 0) {
      res.status(404).send("User not found");
    }
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error querying the database");
  }
};

// Create a new user
const createUser = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).send("Username and password are required");
  }

  try {
    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);

    const newUser = await userModel.create({ username, password_hash });
    res.status(201).json(newUser);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating user");
  }
};

const updateUser = async (req, res) => {
  const id = req.params.id;
  const { username } = req.body;
  if (!username) {
    return res.status(400).send("Username are required");
  }

  try {
    const success = await userModel.updateById(id, { username });
    if (!success) {
      return res.status(404).send("User not found");
    }
    res.status(200).send("User updated successfully");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating user");
  }
};

const deleteUser = async (req, res) => {
  const id = req.params.id;

  try {
    const success = await userModel.deleteById(id);
    if (!success) {
      return res.status(404).send("User not found");
    }
    res.status(200).send("User deleted successfully");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting user");
  }
};

const login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).send("Username and password are required");
  }

  try {
    const user = await userModel.findByUsername(username);
    if (!user) {
      return res.status(401).send("Invalid credentials");
    }

    const passwordMatch = await bcrypt.compare(password, user.password_hash);
    if (!passwordMatch) {
      return res.status(401).send("Invalid credentials");
    }
    res.status(200).send("Login successful");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error during login");
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  login,
};
