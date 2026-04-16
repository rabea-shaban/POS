import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: {
      type: Number,
      required: true,
      unique: true,
    },

    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },

        qty: {
          type: Number,
          required: true,
          min: 1,
        },

        price: {
          type: Number,
          required: true,
        },

        total: {
          type: Number,
          required: true,
        },
      },
    ],

    subTotal: {
      type: Number,
      //   required: true,
    },
    discount: {
      type: Number,
    },
    tax: {
      type: Number,
    },
    finalTotal: {
      type: Number,
    },
    paymentMethod: {
      type: String,
      enum: ["cash", "visa"],
      default: "cash",
    },
    cashier: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
    },
    customer: {
      type: mongoose.Schema.ObjectId,
      ref: "Customer",
      default: null,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Invoice", invoiceSchema);
