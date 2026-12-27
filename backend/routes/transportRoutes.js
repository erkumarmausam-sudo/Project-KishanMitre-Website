const express = require('express');
const { calculateTransport } = require('../controllers/transportController');

const router = express.Router();

router.post('/calculate', calculateTransport);

module.exports = router;
