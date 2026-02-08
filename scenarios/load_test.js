import { runUserFlow } from '../request_logic.js';

export const options = {
  stages: [
    { duration: '5m', target: 50 },  // Ramp-up to 50 users
    { duration: '10m', target: 50 }, // Stay at 50 users
    { duration: '5m', target: 0 },   // Ramp-down
  ],
  thresholds: { http_req_duration: ['p(95)<500'] },
};

export default function() {
  runUserFlow();
}