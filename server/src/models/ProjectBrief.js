const mongoose = require('mongoose');

const requirementItemSchema = new mongoose.Schema(
  {
    item: { type: String, required: true },
    sourcePhrase: { type: String, default: '' },
    status: { type: String, enum: ['CONFIRMED', 'UNCLEAR', 'MISSING'], default: 'CONFIRMED' },
  },
  { _id: false }
);

const deliverableSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
  },
  { _id: false }
);

const clientQuestionSchema = new mongoose.Schema(
  {
    priority: { type: String, enum: ['HIGH', 'MEDIUM', 'LOW'], default: 'MEDIUM' },
    question: { type: String, required: true },
    reason: { type: String, default: '' },
  },
  { _id: false }
);

const projectBriefSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    originalRequest: { type: String, required: true },
    analysisMode: { type: String, enum: ['LIVE_AI', 'DEMO'], default: 'DEMO' },
    confirmedRequirements: { type: [requirementItemSchema], default: [] },
    unclearRequirements: { type: [requirementItemSchema], default: [] },
    missingRequirements: { type: [requirementItemSchema], default: [] },
    briefSections: {
      overview: { type: String, default: 'To be confirmed' },
      targetUsers: { type: String, default: 'To be confirmed' },
      coreFeatures: { type: String, default: 'To be confirmed' },
      timeline: { type: String, default: 'To be confirmed' },
      budget: { type: String, default: 'To be confirmed' },
      constraints: { type: String, default: 'To be confirmed' },
    },
    deliverables: { type: [deliverableSchema], default: [] },
    clientQuestions: { type: [clientQuestionSchema], default: [] },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('ProjectBrief', projectBriefSchema);
