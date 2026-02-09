import http from 'k6/http';
import { check, sleep } from 'k6';

// --- MANUAL ENV PARSER ---
const envFile = open('./.env'); // Read the .env file
const ENV = {};

envFile.split('\n').forEach(line => {
  const parts = line.split('=');
  if (parts.length === 2) {
    ENV[parts[0].trim()] = parts[1].trim();
  }
});
// -------------------------

export function runUserFlow() {
  // Now use our 'ENV' object instead of '__ENV'
  const BASE_URL = ENV.BASE_URL || 'https://fallback.example.com';
  const AUTH_TOKEN = ENV.AUTH_TOKEN;
  const ENDPOINT = ENV.ENDPOINT || '/v1/products';

  const params = {
    headers: {
      'Authorization': `Bearer ${AUTH_TOKEN}`,
      'Content-Type': 'application/json',
    },
  };

  const res = http.get(`${BASE_URL}${ENDPOINT}`, params);
  
  check(res, {
    'status is 200': (r) => r.status === 200,
    'latency < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(Math.random() * 2 + 1); 
}