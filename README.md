In functionsKit 2 hard to evaluate functions are introduced, dedicated JS Workers and Vitest test suites.

1. For use functions you may:

- enter initial data (function arguments) and wait for heavy calculations involving Workers (without freezing app);
- copy/paste them into your code;
- clone this GitHub repo.

2. For testing functions after clone repo you may type in CLI "npm run test" and after you will see result of Jest test suites for them.

3. Functions description:

- findPrimes:
  Evaluates prime numbers in range [0, your_number].
  Prime numbers are those numbers that have only two factors, i.e., 1 and
  the number itself. For example, 2, 3, 7, 11, and so on are prime
  numbers.
  You may pass to argument an integer positive number bigger than 1.

- wordFrequency:
  Function evaluates frequency of each word in your text fragment.
