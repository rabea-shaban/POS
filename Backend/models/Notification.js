import mongoose from "mongoose";

const NotificationSchema = new mongoose.Schema(
  {
    Message: {
      type: String,
    },
    type: {
      type: String,
      enum: ["low_stock", "invoice", "info"],
    },
    seen: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Notification", NotificationSchema);
