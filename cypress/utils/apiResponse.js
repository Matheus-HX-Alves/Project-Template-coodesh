function parseJsonBody(body) {
  if (typeof body === 'string') {
    return JSON.parse(body);
  }

  return body;
}

module.exports = {
  parseJsonBody
};
