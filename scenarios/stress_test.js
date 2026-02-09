import { runUserFlow } from '../request_logic.js';

export const options = {
  stages: [
    { duration: '2m', target: 100 }, 
    { duration: '5m', target: 100 }, 
    { duration: '2m', target: 200 }, // Scale up to push limits
    { duration: '5m', target: 200 },
    { duration: '2m', target: 0 },
  ],
};

export default function() {
  runUserFlow();
}