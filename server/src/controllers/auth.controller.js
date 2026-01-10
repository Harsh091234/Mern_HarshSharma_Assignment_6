  import User from "../models/user.model.js";
  import jwt from "jsonwebtoken";


  import { RefreshToken } from "../models/refreshToken.model.js"
  import { randomInt } from "crypto";


  const generateTokens = (userId) => {
    const accessToken = jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, {
      expiresIn: "1d",
    });
    const refreshToken = jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, {
      expiresIn: "7d",
    });

    return { accessToken, refreshToken };
  };

  const storeRefreshToken = async (userId, refreshToken) => {
    await RefreshToken.create({
      user: userId,
      token: refreshToken,
    });
  };

  const setCookies = (res, refreshToken, accessToken) => {
    res.cookie("access_token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1 * 24 * 60 * 60 * 1000,
    });
    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  };

  export const register = async (req, res) => {
    const { email, password, name } = req.body;
    try {
      const userExists = await User.findOne({ email });

      if (userExists) {
        return res.status(400).json({ message: "User already exists" });
      }
      const verificationCode = randomInt(0, 1000000)
        .toString()
        .padStart(6, "0");

      const user = await User.create({
        name,
        email,
        password,
      });

      const { refreshToken, accessToken } = generateTokens(user._id);
      await storeRefreshToken(user._id, refreshToken);
      setCookies(res, refreshToken, accessToken);



      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } catch (error) {
      if (error.name === "ValidationError") {
        console.log("Error in signup controller", error.message);
        const messages = Object.values(error.errors).map((err) => err.message);
        return res.status(400).json({ message: messages[0] });
      }

      console.log("Error in signup controller", error.message);

      res.status(500).json({ message: error.message });
    }
  };



  export const login = async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      console.log("user", user);
      if (user && (await user.comparePassword(password))) {
        console.log("hi1");
        const { accessToken, refreshToken } = generateTokens(user._id);
        await storeRefreshToken(user._id, refreshToken);
        setCookies(res, refreshToken, accessToken);

        res.json({
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          isVerified: user.isVerified,
        });
      } else {
        res.status(400).json({ message: "Invalid email or password" });
      }
    } catch (error) {
      console.log("Error in login controller", error.message);
      res.status(500).json({ message: error.message });
    }
  };

  export const logout = async (req, res) => {
    try {
      const refreshToken = req.cookies.refresh_token;

      if (refreshToken) {
        const decoded = jwt.verify(
          refreshToken,
          process.env.REFRESH_TOKEN_SECRET
        );
        await RefreshToken.findOneAndDelete({
          user: decoded.userId
        })

      }

      res.clearCookie("access_token");
      res.clearCookie("refresh_token");
      res.json({ message: "Logged out successfully" });
    } catch (error) {
      console.log("Error in logout controller", error.message);
      res.status(500).json({ message: error.message });
    }
  };



  export const getProfile = async (req, res) => {
    try {
      res.json(req.user);
    } catch (error) {
      console.error("Error in getProfile:", error.message);
      res.status(500).json({ error: "Server error, please try again later." });
    }
  };



  export const switchRoleToAdmin = async (req, res) => {
    try {
      const { role } = req.body;
      if (role !== "admin") {
        return res.status(401).json({ message: "Access denied! Admins Only." })
      }

      const updatedUser = await User.findByIdAndUpdate(req.params.userId, {
        role
      }, {
        new: true
      })
      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }
      res.status(200).json(
        updatedUser
      )

    } catch (err) {
      console.error("Error switching role: ", err);
      res.status(500).json({ message: err.message });
    }
  };



  export const toggleRole = async (req, res) => {
    try {
      const userId = req.user._id;
      const user = await User.findById(userId);

      if (!user) return res.status(404).json({ message: "User not found" });

      // Toggle role
      user.role = user.role === "buyer" ? "seller" : "buyer";
      await user.save();

      res.json(user);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
