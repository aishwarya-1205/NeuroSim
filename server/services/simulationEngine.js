/**
 * Simulates backend system behavior under stress.
 * 
 * @param {Object} params
 * @param {number} params.requestRate - Requests per second
 * @param {number} params.servicesCount - Number of microservices
 * @param {number} params.databaseLatency - Base DB latency in ms
 * @param {string} params.failureScenario - 'none', 'service_failure', 'high_latency', 'traffic_spike'
 * @param {string} params.retryStrategy - 'none', 'exponential_backoff'
 * @param {boolean} params.cacheEnabled - true/false
 * @returns {Object} Simulation Results
 */
function runSimulation(params) {
  let {
    requestRate,
    servicesCount,
    databaseLatency,
    failureScenario,
    retryStrategy,
    cacheEnabled
  } = params;

  // Base metrics
  let estimatedResponseTime = databaseLatency + (servicesCount * 15); // Base internal networking
  let failureProbability = 5; // 5% base failure
  let stabilityScore = 100;
  let bottleneckComponent = 'None';

  // Apply cache effects
  if (cacheEnabled) {
    estimatedResponseTime *= 0.6; // 40% reduction
    databaseLatency *= 0.2; // Huge DB load reduction
  }

  // Handle Traffic
  let effectiveLoad = requestRate;
  
  if (failureScenario === 'traffic_spike') {
    effectiveLoad *= 3; // 3x traffic spike
  }

  // If retry is enabled, failed requests add to load
  if (retryStrategy === 'exponential_backoff') {
    // Retries mitigate total failure but increase overall load/latency
    effectiveLoad *= 1.2;
    failureProbability *= 0.5; // Reduces actual failure rate
    estimatedResponseTime *= 1.5; // Increases overall response time due to retries
  }

  let loadThreshold = servicesCount * 500; // Each service handles ~500 rps comfortably

  if (effectiveLoad > loadThreshold) {
    let overloadFactor = effectiveLoad / loadThreshold;
    estimatedResponseTime *= overloadFactor;
    failureProbability += (overloadFactor * 10);
    stabilityScore -= (overloadFactor * 15);
    bottleneckComponent = 'API Gateway / Services Load';
  }

  // Handle Database Latency Bottleneck
  if (databaseLatency > 150) {
    bottleneckComponent = 'Database';
    estimatedResponseTime += databaseLatency * 1.5; // Query pile-up
    failureProbability += 10;
    stabilityScore -= 20;
  }

  // Handle Service Failure
  if (failureScenario === 'service_failure') {
    // Cascading failure
    failureProbability += 40;
    stabilityScore -= 50;
    estimatedResponseTime *= 2; 
    bottleneckComponent = 'Microservice cascade (Dependency failure)';
  } else if (failureScenario === 'high_latency') {
    estimatedResponseTime += 1000; // Add 1s latency
    stabilityScore -= 30;
    if (bottleneckComponent === 'None') {
       bottleneckComponent = 'Network / IO';
    }
  }

  // Clamp values
  stabilityScore = Math.max(0, Math.min(100, Math.round(stabilityScore)));
  failureProbability = Math.max(0, Math.min(100, Math.round(failureProbability)));
  estimatedResponseTime = Math.round(estimatedResponseTime);

  return {
    estimatedResponseTime,
    systemStabilityScore: stabilityScore,
    failureProbability,
    bottleneckComponent
  };
}

module.exports = {
  runSimulation
};
