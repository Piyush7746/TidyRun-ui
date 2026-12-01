const rawUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
const baseUrl = rawUrl.replace(/\/+$/, '');

// TidyRun-API GraphQL endpoint
export const GRAPHQL_URL = baseUrl.endsWith('/graphql') ? baseUrl : `${baseUrl}/graphql`;

// Base URL for Socket.IO and plain REST endpoints (e.g. /health)
export const API_BASE_URL = GRAPHQL_URL.replace(/\/graphql$/, '');
