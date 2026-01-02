export function findPrimes(max) {
  const primes = [];
  for (let i = 2; i < max; i++) {
    if (isPrime(i)) primes.push(i);
  }
  return primes;
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

export function wordFrequency(text) {
  const freq = {};
  const words = text.toLowerCase().match(/\b\w+\b/g);

  for (const word of words) {
    freq[word] = (freq[word] || 0) + 1;
  }

  const result = [];
  for (let key of Object.keys(freq)) {
    result.push(`"${key}": ${freq[key]}; `);
  }

  return result;
}
