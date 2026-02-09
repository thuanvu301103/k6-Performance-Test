import { runUserFlow } from '../request_logic.js';

export const options = {
  stages: [
    { duration: '10s', target: 50 },  
    { duration: '1m', target: 1000 }, // Sudden spike to 1000 users
    { duration: '2m', target: 1000 }, 
    { duration: '10s', target: 0 },   
  ],
};

export default function() {
  runUserFlow();
}