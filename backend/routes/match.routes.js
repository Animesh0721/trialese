const express = require('express');
const router = express.Router();
const { computeMatches } = require('../controllers/match.controller');

router.post('/', computeMatches);

module.exports = router;
