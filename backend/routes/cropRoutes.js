const express = require('express');
const { getCrops, getCropHistory } = require('../controllers/cropController');

const router = express.Router();

router.get('/', getCrops);
router.get('/:cropId/history', getCropHistory);

module.exports = router;
