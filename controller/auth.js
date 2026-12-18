import bcrypt from "bcrypt";
import { User } from "../models/schema.js";
import jwt from "jsonwebtoken";


// REGISTER API
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body || {};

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
    } else if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      typeof role !== "string"
    ) {
      return res.status(400).json({
        status: false,
        message: "Invalid input",
      });
    } else if (!["admin", "student"].includes(role)) {
      return res.status(400).json({
        status: false,
        message: "Invalid role",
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
    await User.create({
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
    const { email, password } = req.body || {};

    // 1. Check required fields
    if (!email || !password) {
      return res.status(400).json({
        status: false,
        message: "Email and password are required",
      });
    }

    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({
        status: false,
        message: "Invalid input",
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

    const payload = {
      id: user.id,
      name: user.name,
      role: user.role
    }

    const secret = process.env.JWTSECRET
    const token = jwt.sign(payload, secret, { expiresIn: "15m" });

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
      token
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
  try {
    const { email } = req.body || {};

    // 1. Check email
    if (!email || typeof email !== "string") {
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
  try {
    const name = req.body?.name ?? req.query?.name;

    if (!name || typeof name !== "string") {
      return res
        .status(400)
        .json({ status: false, message: "Name is required" });
    }

    const userdata = await User.findOne({ name }).select("-password");

    // Check user
    if (!userdata) {
      return res
        .status(404)
        .json({ status: false, message: "User Not Found!" });
    }

    //Show User detail
    return res.status(200).json({
      status: true,
      message: "User Found Successfully!",
      userdata: userdata,
    });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

//Find User API

export const finduserbyid = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email || typeof email !== "string") {
      return res
        .status(400)
        .json({ status: false, message: "Email is required" });
    }

    const userdata = await User.findOne({ email });

    // Check user
    if (!userdata) {
      return res
        .status(404)
        .json({ status: false, message: "User Not Found!" });
    }

    //Show User detail
    return res.status(200).json({
      status: true,
      message: "User Found Successfully!",
      userdata: userdata,
    });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};


// UPDATE USER API

export const updateuser = async (req, res) => {
  try {
    const { name, email } = req.body || {};

    if (!email || !name || typeof email !== "string" || typeof name !== "string") {
      return res.status(400).json({
        status: false,
        message: "Email and name are required",
      });
    }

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
  try {
    const { name, email, password, role } = req.body || {};

    if (!email || !name || typeof email !== "string" || typeof name !== "string") {
      return res.status(400).json({
        status: false,
        message: "Email and name are required",
      });
    }

    if (role !== undefined && !["admin", "student"].includes(role)) {
      return res.status(400).json({
        status: false,
        message: "Invalid role",
      });
    }

    if (password !== undefined && (typeof password !== "string" || password.length < 10)) {
      return res.status(400).json({
        status: false,
        message: "Password must be at least 10 characters",
      });
    }

    // Checking whether user exists
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(404).json({
        status: false,
        message: "User Not Found!",
      });
    }

    const updatedPassword = password
      ? await bcrypt.hash(password, 10)
      : existingUser.password;

    // Replacing user while preserving required fields
    const user = await User.replaceOne(
      { email },
      {
        name,
        email,
        password: updatedPassword,
        role: role ?? existingUser.role,
      }
    );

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


export const userlist = async (req, res) => {

  const { name, email, password, role } = req.body;
  try {
    const users = await User.find({});
    if (!users) {
      return res.status(404).json({
        status: "true",
        message: "no user"
      })
    }
    res.status(200).json({
      users
    });

  }
  catch (error) {
    res.status(400).json({
      message: error.message,
      status: "false"
    })
  }
}