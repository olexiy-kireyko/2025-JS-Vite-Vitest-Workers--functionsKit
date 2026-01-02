import { wordFrequency } from "./utils.js";

onmessage = (e) => {
  if (!e.data) return;
  const result = wordFrequency(e.data);
  postMessage(result);
};
