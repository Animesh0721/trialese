const express = require('express');
const router = express.Router();
const { shortlistCandidates } = require('../controllers/ai.controller');

router.post('/shortlist', shortlistCandidates);

module.exports = router;
