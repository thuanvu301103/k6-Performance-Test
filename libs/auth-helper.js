import http from 'k6/http';
import { settings } from '../env/config.js';

export function getAccessToken(username, password) {
    const payload = JSON.stringify({ email: username, password: password });
    const params = { headers: { 'Content-Type': 'application/json' } };
    
    const res = http.post(`${settings.baseUrl}${settings.endpoints.login}`, payload, params);
    return res.json('data').access_token; 
}