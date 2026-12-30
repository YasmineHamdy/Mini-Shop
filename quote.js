const products = require('./products');
function discountFor(subtotalCents) {
  if (subtotalCents < 2500) return 0;
  return Math.floor((subtotalCents + 5) / 10);
}

function quote(request) {
  const legacyRequest = Array.isArray(request);
  const items = legacyRequest ? request : request?.items;
  if (!Array.isArray(items)) throw new RangeError('Send an array of cart items');
  let totalCents = 0;
  const seen = new Set();
  for (const row of items) {
    const product = products.find(p => p.id === row?.id);
    if (!product) throw new RangeError('Unknown product');
    if (seen.has(product.id)) throw new RangeError('Use one row per product');
    seen.add(product.id);
    if (!Number.isInteger(row.quantity) || row.quantity < 1)
      throw new RangeError('Use a positive whole number');
    if (row.quantity > product.stock) throw new RangeError('Not enough stock');
    totalCents += product.priceCents * row.quantity;
  }
  if (legacyRequest) return { totalCents };

  if (request.code !== undefined && typeof request.code !== 'string')
    throw new RangeError('Coupon code must be text');
  let code = request.code === undefined ? '' : request.code.trim().toUpperCase();
  if (/\s/.test(code)) throw new RangeError('Use one coupon code');
  if (code === 'OLD10') throw new RangeError('Coupon code has expired');
  if (code && code !== 'SAVE10') throw new RangeError('Unknown coupon code');
  if (items.length === 0) code = '';
  const discountCents = code === 'SAVE10' ? discountFor(totalCents) : 0;
  return {
    subtotalCents: totalCents,
    discountCents,
    totalCents: totalCents - discountCents,
    code
  };
}
module.exports = { quote, discountFor };
