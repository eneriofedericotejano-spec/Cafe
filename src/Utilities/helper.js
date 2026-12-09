
export function getLineTotal(line) {
  const addOnsTotal = line.addOns.reduce((sum, addOn) => sum + addOn.price, 0);
  return (line.price + addOnsTotal) * line.quantity;
}