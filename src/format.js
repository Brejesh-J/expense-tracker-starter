const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

// Whole amounts drop the ".00"; anything with cents keeps both digits.
export const formatMoney = (value) => money.format(value).replace(/\.00$/, '');

// Parse "YYYY-MM-DD" as a local date so it doesn't shift a day in western time zones.
export const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
