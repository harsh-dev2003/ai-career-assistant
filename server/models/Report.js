const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    jobTitle: {
      type: String,
      required: true,
      trim: true,
    },
    jobDescription: {
      type: String,
      required: true,
    },
    resumeText: {
      type: String,
      required: true,
    },
    resumeSkills: {
      type: [String],
      default: [],
    },
    jobSkills: {
      type: [String],
      default: [],
    },
    matchingSkills: {
      type: [String],
      default: [],
    },
    missingSkills: {
      type: [String],
      default: [],
    },
    matchPercentage: {
      type: Number,
      default: 0,
    },
    interviewQuestions: {
      type: [
        {
          question: String,
          category: String,
          difficulty: {
            type: String,
            enum: ['Easy', 'Medium', 'Hard'],
          },
        },
      ],
      default: [],
    },
    suggestions: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Report', reportSchema);
