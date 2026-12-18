const express = require('express');
const _ = require('lodash');
const dayjs = require('dayjs');

const app = express();

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', time: dayjs().toISOString() });
});

app.get('/words', (req, res) => {
  const text = String(req.query.text || '');
  const counts = _.countBy(text.toLowerCase().split(/\W+/).filter(Boolean));
  res.json(counts);
});

module.exports = app;
