const { doctors } = require('../data/data');

exports.getDoctors = (request, response) => {
  response.status(200).json(doctors);
};
