export function costPerVisit(fee, visits) {
  return Math.max(0, fee) / Math.max(0.5, visits);
}
export function annualOverpay(fee, visits, dropIn) {
  return 12 * (fee - visits * dropIn);
}
export function breakEvenVisits(fee, dropIn) {
  return fee / Math.max(1, dropIn);
}
