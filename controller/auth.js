import bcrypt from "bcrypt";
import { User } from "../models/schema.js";

// REGISTER API
export const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    // 1. Validate input fields
    if (!name) {
      return res.status(400).json({
        status: false,
        message: "Name is missing!!",
      });
    } else if (!email) {
      return res.status(400).json({
        status: false,
        message: "Email field is missing!!",
      });
    } else if (!password) {
      return res.status(400).json({
        status: false,
        message: "Password field is missing!!",
      });
    } else if (!role) {
      return res.status(400).json({
        status: false,
        message: "Role field is missing!!",
      });
    } else if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({
        status: false,
        message: "Invalid input",
      });
    } else if (password.length < 10) {
      return res.status(400).json({
        status: false,
        message: "Password is too short",
      });
    }

    // 2. Check whether email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        status: false,
        message: "Email already registered",
      });
    }

    // 3. Encrypt (hash) password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Store user in MongoDB
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    // 5. Send response
    return res.status(201).json({
      status: true,
      message: "User registered successfully",
    });
  } catch (error) {
    console.log("Error occurred in register API:", error.message);

    return res.status(500).json({
      status: false,
      message: "Internal server error",
    });
  }
};

// LOGIN API
export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check required fields
    if (!email || !password) {
      return res.status(400).json({
        status: false,
        message: "Email and password are required",
      });
    }

    // 2. Find user in database
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        status: false,
        message: "User not found!",
      });
    }

    // 3. Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        status: false,
        message: "Invalid password",
      });
    }

    // 4. Login successful
    return res.status(200).json({
      status: true,
      message: "Login successful",
    });
  } catch (error) {
    console.log("Login error:", error.message);

    return res.status(500).json({
      status: false,
      message: "Internal server error",
    });
  }
};

// DELETE USER API
export const deluser = async (req, res) => {
  const { email } = req.body;

  try {
    // 1. Check email
    if (!email) {
      return res.status(400).json({
        status: false,
        message: "Email is required",
      });
    }

    // 2. Find user
    const find = await User.findOne({ email });

    if (!find) {
      return res.status(404).json({
        status: false,
        message: "Email not found!",
      });
    }

    // 3. Delete user
    await User.deleteOne({ email });

    // 4. Send response
    return res.status(200).json({
      status: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.log("Delete error:", error.message);

    return res.status(500).json({
      status: false,
      message: "Internal server error",
    });
  }
};

//Find User API

export const finduser = async (req, res) => {
  const { name } = req.body;
  const userdata = await User.findOne({ name });

  try {
    // Check user
    if (!userdata) {
      return res
        .status(400)
        .json({ status: false, message: "User Not Found!" });
    }

    //Show User detail
    res.status(200).json({
      status: true,
      message: "User Found Successfully!",
      userdata: userdata,
    });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

// UPDATE USER API

export const updateuser = async (req, res) => {
  const { name, email } = req.body;

  try {
    // Checking whether user exists
    const username = await User.findOne({ email });

    if (!username) {
      return res.status(404).json({
        status: false,
        message: "User Not Found!",
      });
    }

    // Updating user
    const user = await User.updateOne({ email }, { name });

    return res.status(200).json({
      status: true,
      message: "Updated successfully!",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


//Put method
export const update = async (req, res) => {
  const { name, email } = req.body;

  try {
    // Checking whether user exists
    const username = await User.findOne({ email });

    if (!username) {
      return res.status(404).json({
        status: false,
        message: "User Not Found!",
      });
    }

    // Updating user
    const user = await User.replaceOne({ email }, { name });

    return res.status(200).json({
      status: true,
      message: "Updated successfully!",
      data: user
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
