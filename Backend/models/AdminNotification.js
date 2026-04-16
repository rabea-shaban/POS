import mongoose from "mongoose";

const adminNotificationSchema = new mongoose.Schema(
  {
    message: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      enum: ["info", "transaction", "project"],
      default: "info",
    },

    seen: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("AdminNotification", adminNotificationSchema);
