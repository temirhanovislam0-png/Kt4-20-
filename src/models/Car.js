import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
  {
    brand: {
      type: String,
      required: [true, "Марка не может быть пустой"],
      trim: true,
    },
    model: {
      type: String,
      required: [true, "Модель не может быть пустой"],
      trim: true,
    },
    year: {
      type: Number,
      required: [true, "Год выпуска обязателен"],
      min: 1900,
      max: new Date().getFullYear() + 1,
    },
    mileage: {
      type: Number,
      required: [true, "Пробег обязателен"],
      min: 0,
    },
    price: {
      type: Number,
      required: [true, "Цена обязательна"],
      min: 0,
    },
    images: {
      type: [String],
      default: [],
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  
);

export default mongoose.model("Car", carSchema);