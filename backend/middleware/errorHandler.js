module.exports = (error, request, response, next) => {
  console.error(error);
  const statusCode = error.name === 'ValidationError' || error.code === 11000
    ? 400
    : error.statusCode || 500;

  let message = error.message;
  if (error.name === 'ValidationError') {
    message = Object.values(error.errors).map((validationError) => validationError.message).join('; ');
  } else if (error.code === 11000) {
    message = 'A record with the same unique value already exists';
  } else if (statusCode === 500) {
    message = 'Internal server error';
  }

  response.status(statusCode).json({
    success: false,
    error: {
      status: statusCode,
      message,
    },
  });
};
