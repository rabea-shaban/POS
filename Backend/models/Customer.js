import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  email: {
    type: String,
    unique: true,
  },
  phone: {
    type: Number,
    },
    points: {
      type: Number,
      default: 0,
  },
  address: {
    type: String,
  },
});

export default mongoose.model("Customer", customerSchema);
