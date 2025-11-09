const express = require('express');
const router = express.Router();
const { fetchExternalData } = require('../controllers/externalApiController');
const { protect } = require('../middleware/authMiddleware');

router.route('/data').get(protect, fetchExternalData);

module.exports = router;