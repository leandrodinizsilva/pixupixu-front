export function toMoney(value: number): string {
  const trunc =  Math.trunc(value * 100) / 100;
  return `R$ ${trunc.toFixed(2)}`;
}