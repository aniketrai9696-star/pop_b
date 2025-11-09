const axios = require('axios');
const asyncHandler = require('express-async-handler');

// @desc    Fetch data from an external API
// @route   GET /api/external/data
// @access  Private
const fetchExternalData = asyncHandler(async (req, res) => {
  const response = await axios.get(process.env.EXTERNAL_API_URL);
  res.json(response.data);
});

module.exports = { fetchExternalData };