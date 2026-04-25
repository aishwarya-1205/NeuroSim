const OpenAI = require('openai');
const dotenv = require('dotenv');

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Gets an AI explanation based on the simulation parameters and results.
 * @param {Object} parameters 
 * @param {Object} results 
 * @returns {Promise<Object>} Object containing explanation, why, and suggestions
 */
async function generateExplanation(parameters, results) {
  try {
    const prompt = `
You are an expert distributed systems reliability engineer.
A user has just run a system behavior simulation with the following parameters:
- Request Rate: ${parameters.requestRate} req/sec
- Services Count: ${parameters.servicesCount}
- Database Latency: ${parameters.databaseLatency} ms
- Failure Scenario: ${parameters.failureScenario}
- Retry Strategy: ${parameters.retryStrategy}
- Cache Enabled: ${parameters.cacheEnabled ? 'Yes' : 'No'}

The simulation produced the following results:
- Estimated Response Time: ${results.estimatedResponseTime} ms
- System Stability Score: ${results.systemStabilityScore} / 100
- Failure Probability: ${results.failureProbability}%
- Bottleneck Component: ${results.bottleneckComponent}

Analyze these results. Provide your response as a JSON object with exactly these three keys:
{
  "explanation": "A clear, concise summary of what happened during the simulation.",
  "why": "A detailed technical explanation of WHY the system behaved this way based on the inputs.",
  "suggestions": ["Suggestion 1", "Suggestion 2", "Suggestion 3"]
}

Ensure the response is strictly valid JSON without markdown wrapping.`;

    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "gpt-4o-mini", // Using mini for speed/cost, adjust if needed
      response_format: { type: "json_object" }
    });

    const aiResponseText = completion.choices[0].message.content;
    const aiResponse = JSON.parse(aiResponseText);
    
    return aiResponse;
  } catch (error) {
    console.error("AI Service Error (falling back to simulation):", error.message || error);
    
    // Always fallback to high-quality simulated analysis to keep the app working
    return getSimulatedResponse(parameters, results);
  }
}

/**
 * Provides a high-quality simulated response when OpenAI is unavailable.
 */
function getSimulatedResponse(parameters, results) {
  const isHealthy = results.systemStabilityScore >= 80;
  const isCritical = results.systemStabilityScore < 50;
  
  let explanation = `The system is currently operating at ${results.estimatedResponseTime}ms latency. `;
  if (isHealthy) {
    explanation += "Performance is within optimal bounds for the current configuration.";
  } else if (isCritical) {
    explanation += "The system is under significant stress and experiencing performance degradation.";
  } else {
    explanation += "The system is showing signs of moderate congestion.";
  }

  let why = `The primary bottleneck is identified as '${results.bottleneckComponent}'. `;
  if (parameters.failureScenario === 'traffic_spike') {
    why += "The sudden increase in request volume has exceeded the horizontal scaling capacity of the services.";
  } else if (parameters.failureScenario === 'service_failure') {
    why += "A critical dependency failure has triggered a cascade effect across the microservices mesh.";
  } else if (parameters.databaseLatency > 150) {
    why += "Database query execution times are exceeding the connection pool timeout thresholds.";
  } else {
    why += `The high request rate of ${parameters.requestRate} req/s is saturating available resources.`;
  }

  const suggestions = [
    parameters.cacheEnabled ? "Optimize cache eviction policies to improve hit rate." : "Implement a Redis caching layer to offload the database.",
    parameters.servicesCount < 10 ? "Consider increasing service count to improve parallel processing." : "Review service-to-service communication overhead.",
    parameters.retryStrategy === 'none' ? "Implement exponential backoff to handle transient failures." : "Tune retry jitter to prevent thundering herd problems."
  ];

  return { explanation, why, suggestions };
}

module.exports = {
  generateExplanation
};
