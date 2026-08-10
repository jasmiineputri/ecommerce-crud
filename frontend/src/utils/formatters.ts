/**
 * Format number to Rupiah currency format
 * Example: 1500000 => "Rp1.500.000"
 */
export const formatRupiah = (amount: number): string => {
  const roundedAmount = Math.floor(amount);
  return `Rp${roundedAmount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
};
