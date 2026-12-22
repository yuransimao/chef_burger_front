/** Endereço do backend, usado pelo proxy `/api` e pela ligação em tempo real. */
export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === 'production'
    ? 'https://chef-burger-api.onrender.com'
    : 'http://localhost:3001')
).replace(/\/$/, '')
