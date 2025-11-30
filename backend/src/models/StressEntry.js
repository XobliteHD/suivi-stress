const mongoose = require("mongoose");

const stressEntrySchema = new mongoose.Schema(
  {
    identifier: {
      type: String,
      required: true,
      trim: true
    },
    level: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    mood: {
      type: String,
      required: true,
      trim: true
    },
    comment: {
      type: String,
      default: ""
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: false
  }
);

module.exports = mongoose.model("StressEntry", stressEntrySchema);
