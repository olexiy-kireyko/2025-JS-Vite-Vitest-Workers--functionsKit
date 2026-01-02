import { findPrimes } from "./utils.js";

onmessage = (e) => {
  if (!e.data) return;
  const result = findPrimes(e.data);
  postMessage(result);
};
