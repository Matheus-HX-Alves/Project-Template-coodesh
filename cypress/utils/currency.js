function parseCurrencyValue(value) {
  return Number(String(value).replace(/\D/g, ''));
}

module.exports = {
  parseCurrencyValue
};
