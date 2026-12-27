const express = require('express');
const { getMandis, getMandiComparison } = require('../controllers/mandiController');

const router = express.Router();

router.get('/', getMandis);
router.get('/compare', getMandiComparison);

module.exports = router;
