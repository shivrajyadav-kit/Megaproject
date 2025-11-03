import { body } from "express-validator";
import { asyncHandler } from "../utils/async-handler.js";

const registerUser = asyncHandler(async (req, res) => {
  const { email, username, password, role } = req.body;

  if (!email || !username || !password || !role) {
    return res.status(404).json({
      message: "All feilds are required",
    });
  }
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User alredy exits",
      });
    }

    const user = await User.create({
      email,
      username,
      password,
    });
    if (!user) {
      return res.status(400).json({
        message: "User not registred",
      });
    }

    const token = crypto.randomBytes(32).toString("hex");
    user.verificationToken = token;

    const regUser = await user.save();

    // send email
    //  {

    //...?
    // }

    return res.status(200).json({
      message: "User Register",
      regUser,
      success: true,
    });
  } catch (error) {
    consolr.error(error);
    return res.status(200).json({
      message: "something went wrong",
      error,
    });
  }
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "All feilds are required",
    });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Invalid eamil or passord",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const token = Jwt.sign(
      {
        id: user_id,
        role: user.role,
      },
      JWT_SECRET,
      {
        expiresIn: "24h",
      },
    );

    const cookieOption = {
      httponly: true,
      secure: true,
      maxAge: 24 * 60 * 60 * 1000,
    };

    res.cookie("token", token);

    return res.status(200).json({
      success: true,
      meaasge: "Login succesfull",
      token,
      user: {
        id:user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(error);
  }
});

const logoutUser = asyncHandler(async (req, res) => {
  try {
    res.cookie("token", "", {});
    return res.status(200).json({
      success: true,
      message: "Logged out succesfuly",
    });
  } catch (error) {
    console.error("Error destroying session:", err);
    return res.status(500).json({
      message: "Could not log out.",
    });
  }
});

const verifyEmail = asyncHandler(async (req, res) => {
  const { email } = req.body;
  try {
    const isValid = await emailVerify(email); // confused in User.eamilVerify
    console.log(isValid);
    if (!isValid) {
      return res.status(400).json({
        message: "Email not verify",
      });
    }

    return res.status(200).json({
      message: "Email verify successfuly",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json(error);
  }
});
const resendVerificationEmail = asyncHandler(async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findByEmail(email);

    if (!user) {
      return res.status(400).json({
        message: "email not verify",
      });
    }
    const verificationToken = await genrateVerificationToken(user);

    const saveVerificationToken = await verificationToken.save();

    return res.status(200).json({
      message: "Verification email resent sucesfuly",
    });
  } catch (error) {
    console.error("Error resending verification email:", error);
    res.status(500).json({ message: "Failed to resend verification email." });
  }
});


const refreshAcessToken = asyncHandler(async (req, res) => {
  const { email, username, password, role } = req.body;

  // validation
});

const forgotPasswordRequest = asyncHandler(async (req, res) => {
  const { email, username, password, role } = req.body;

  // validation
});
const changeCurrentPassword = asyncHandler(async (req, res) => {
  const { email, username, password, role } = req.body;

  // validation
});

const getCurrentUser = asyncHandler(async (req, res) => {
  const { email, username, password, role } = req.body;

  // validation
});

export { registerUser, loginUser,logoutUser,verifyEmail,resendVerificationEmail};
