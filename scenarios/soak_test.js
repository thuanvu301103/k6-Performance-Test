import { runUserFlow } from '../request_logic.js';

export const options = {
  stages: [
    { duration: '5m', target: 40 },
    { duration: '8h', target: 40 }, // Sustained load for 8 hours
    { duration: '5m', target: 0 },
  ],
};

export default function() {
  runUserFlow();
}