export function formatNumber(n) {

  const names = ["K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"];

  let value = n;
  let i = -1;
  
  n = Math.floor(n);
  if (n < 1000) {
    return String(n);
  }

  while (value >= 1000 && i < names.length - 1) {
    value = value / 1000;
    i = i + 1;
  }

  value = Math.floor(value * 100) / 100;

  return value + names[i];
}