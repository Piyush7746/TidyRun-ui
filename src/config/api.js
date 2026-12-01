const rawUrl = process.env.NEXT_PUBLIC_API_URL;
const devUrl = 'http://localhost:3001/api';
const prodUrl = '/api'; // set NEXT_PUBLIC_API_URL in production

export const API_URL = rawUrl
    ? (rawUrl.endsWith('/api') ? rawUrl : `${rawUrl}/api`)
    : (process.env.NODE_ENV === 'development' ? devUrl : prodUrl);
