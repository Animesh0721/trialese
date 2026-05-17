const express = require('express');
const router = express.Router();
const {
  createCandidate,
  getCandidates,
} = require('../controllers/candidate.controller');

router.route('/').post(createCandidate).get(getCandidates);

module.exports = router;
