import http from 'k6/http';
import { check, sleep } from 'k6';
import { settings } from '../env/config.js';
import { getAccessToken } from '../libs/auth-helper.js';

// 1. Performance Configuration
export const options = {
    stages: [
        { duration: '30s', target: 20 }, // Ramp-up to 20 users
        { duration: '1m', target: 20 },  // Stay at 20 users
        { duration: '20s', target: 0 },  // Ramp-down
    ],
    thresholds: {
        http_req_duration: ['p(95)<500'], // 95% of requests must be under 500ms
        http_req_failed: ['rate<0.01'],   // Error rate must be < 1%
    },
};

// 2. Main Logic
export default function () {
    const token = getAccessToken(settings.credentials.email, settings.credentials.password);
    const params = {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    };
    const res = http.get(`${settings.baseUrl}${settings.endpoints.mapnodes(1)}`, params);

    // Validate responses
    check(res, {
        'is status 200': (r) => r.status === 200,
        'transaction time < 500ms': (r) => r.timings.duration < 500,
    });

    sleep(1);
}