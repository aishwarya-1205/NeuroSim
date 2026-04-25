const Simulation = require('../models/Simulation');
const { runSimulation } = require('../services/simulationEngine');
const { generateExplanation } = require('../services/aiService');

exports.createSimulation = async (req, res) => {
  try {
    const parameters = req.body;
    
    // 1. Run simulation logic
    const results = runSimulation(parameters);

    // 2. Generate AI Explanation
    const aiExplanation = await generateExplanation(parameters, results);

    // 3. Save to database
    const simulation = new Simulation({
      parameters,
      results,
      aiExplanation
    });
    
    await simulation.save();

    // 4. Return to client
    res.status(201).json(simulation);
  } catch (error) {
    console.error('Error in createSimulation:', error);
    res.status(500).json({ error: 'Failed to run simulation' });
  }
};

exports.getSimulations = async (req, res) => {
  try {
    const simulations = await Simulation.find().sort({ createdAt: -1 }).limit(20);
    res.status(200).json(simulations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch history' });
  }
};

exports.getSimulationById = async (req, res) => {
  try {
    const simulation = await Simulation.findById(req.params.id);
    if (!simulation) {
      return res.status(404).json({ error: 'Simulation not found' });
    }
    res.status(200).json(simulation);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch simulation' });
  }
};
