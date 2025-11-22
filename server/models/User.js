const { Schema, model } = require('mongoose');

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['client', 'agent', 'admin'],
      default: 'client',
    },
    organization: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);

module.exports = model('User', userSchema);

