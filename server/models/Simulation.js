const mongoose = require('mongoose');

const simulationSchema = new mongoose.Schema({
  parameters: {
    requestRate: { type: Number, required: true },
    servicesCount: { type: Number, required: true },
    databaseLatency: { type: Number, required: true },
    failureScenario: { 
      type: String, 
      enum: ['none', 'service_failure', 'high_latency', 'traffic_spike'], 
      default: 'none' 
    },
    retryStrategy: { 
      type: String, 
      enum: ['none', 'exponential_backoff'], 
      default: 'none' 
    },
    cacheEnabled: { type: Boolean, default: false }
  },
  results: {
    estimatedResponseTime: { type: Number, required: true },
    systemStabilityScore: { type: Number, required: true },
    failureProbability: { type: Number, required: true },
    bottleneckComponent: { type: String, required: true }
  },
  aiExplanation: {
    explanation: { type: String, required: true },
    why: { type: String, required: true },
    suggestions: [{ type: String }]
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Simulation', simulationSchema);
