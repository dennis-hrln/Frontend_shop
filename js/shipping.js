// Shipping configuration and helpers
// Edit this file to add, remove, or change shipping options, prices, and countries.

window.SHIPPING_OPTIONS = [
  {
    id: 'standard',
    name: 'Standard Shipping',
    type: 'basic',
    // prices per country code (ISO 2-letter). Price in EUR, days as a string.
    countries: {
      DE: { price: 2.99, days: '2-4 business days' },
      EU: { price: 5.99, days: '3-5 business days' },
      CH: { price: 9.99, days: '4-7 business days' },
    }
  },
  {
    id: 'express',
    name: 'Express Delivery',
    type: 'express',
    countries: {
      DE: { price: 9.99, days: '1-2 business days' },
      EU: { price: 12.99, days: '1-3 business days' },
      CH: { price: 19.99, days: '1-3 business days' },
    }
  },
  {
    id: 'pickup',
    name: 'Local Pickup',
    type: 'basic',
    countries: {
      DE: { price: 0.00, days: 'Ready in 1 business day' }
    }
  }
];

window.getShippingOptionsForCountry = (countryCode) => {
  const code = (countryCode || 'DE').toUpperCase();
  return window.SHIPPING_OPTIONS.map(opt => {
    const c = opt.countries[code];
    return c ? Object.assign({ id: opt.id, name: opt.name, type: opt.type, country: code }, c) : null;
  }).filter(Boolean);
};

window.getShippingInfo = (optionId, countryCode) => {
  const opts = getShippingOptionsForCountry(countryCode);
  return opts.find(o => o.id === optionId) || null;
};
