import mongoose from "mongoose";
import SecurityUtils from "../utils/securityutils.js";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 4,
      validate: {
        validator: function (v) {
          return /^[a-zA-Z0-9]+$/.test(v);
        },
        message: "please enter a valid username",
      },
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: function (v) {
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        },
        message: "please enter a valid email address",
      },
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      validate: {
        validator: function (value) {
          if (
            this.isModified("password") &&
            value &&
            !value.startsWith("$2b$")
          ) {
            const validationResult = SecurityUtils.validatePassword(value);
            return validationResult.success;
          }
          return true;
        },
        message: function (props) {
          if (props.value && !props.value.startsWith("$2b$")) {
            const validationResult = SecurityUtils.validatePassword(
              props.value,
            );
            return (validationResult.errors || []).join(".");
          }
          return "password validation failed";
        },
      },
    },
    role: {
      type: String,
      enum: ["Super_admin", "client_admin", "client_viewer"],
      default: "client_viewer",
    },
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      required: function () {
        return this.role !== "Super_admin";
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    // permissions field to store the user's permissions
    permissions: {
      cancreateApi: {
        type: Boolean,
        default: false,
      },
      canViewanalytics: {
        type: Boolean,
        default: true,
      },
      canManageUsers: {
        type: Boolean,
        default: false,
      },
      canExportData: {
        type: Boolean,
        default: false,
      },
    },
  },
  {
    timestamps: true,
    collection: "users",
  },
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  try {
    const hashedPassword = await bcrypt.hash(this.password, 10);
    this.password = hashedPassword;
    next();
  } catch (error) {
    next(error);
  }
});

// indexing for faster queries on clientId and isActive fields
userSchema.index({
  clientId: 1,
  isActive: 1,
});

userSchema.index({
  role: 1,
});

const User = mongoose.model("User", userSchema);
export default User;
