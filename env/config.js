export const settings = {
    baseUrl: __ENV.BASE_URL || 'http://localhost:3004',
    credentials: {
        email: __ENV.EMAIL || 'default-email@example.com',
        password: __ENV.PASSWORD || 'default-password'
    },
    endpoints: {
        login: '/auth/login',
        mapnodes: (id) => `/map-nodes/${id}/descendants`
    }
};