require('newrelic');   // New Relic agent must load first

const express = require('express');
const app = express();

// Normal endpoint
app.get('/', (req, res) => {
  res.send('Observability demo running on AWS EKS');
});

// Slow endpoint (simulate latency)
app.get('/slow', async (req, res) => {
  await new Promise(resolve => setTimeout(resolve, 3000)); // 3 sec delay
  res.send('Slow response completed');
});

// Error endpoint (simulate 500 error)
app.get('/error', (req, res) => {
  throw new Error("Simulated error for testing");
});

app.listen(3000, () => {
  console.log("App running on port 3000");
});
