import axios from 'axios';
import type { User } from '../../layout/interfaces/user';

const API_BASE = 'http://localhost:8080';

/**
 * Generates the authorization configuration for HTTP requests.
 * @returns An object containing the Authorization header with the stored token.
 */
const getConfig = () => ({
  headers: { 
    'Authorization': localStorage.getItem('auth'), 
    'Content-Type': 'application/json' 
  }
});

/**
 * Fetches all users from the administrative endpoint.
 * @returns A promise with the array of User objects.
 */
export const getUsers = async () => {
  // Updated route from /admin/usuarios to /admin/users
  const response = await axios.get(`${API_BASE}/admin/users`, getConfig());
  return response.data;
};

/**
 * Registers a new user in the system.
 * @param user The User object to be saved.
 * @returns A promise with the created user data.
 */
export const saveNewUser = async (user: User) => {
  // Updated route from /admin/usuarios to /admin/users
  const response = await axios.post(`${API_BASE}/admin/users`, user, getConfig());
  return response.data;
};

/**
 * Creates a loan record by assigning a book to a user.
 * @param userId Unique identifier of the user.
 * @param bookId Unique identifier of the book.
 * @returns A promise with the loan confirmation data.
 */
export const loanBookToUser = async (userId: number, bookId: number) => {
  // Updated route to match the new English endpoint structure
  const response = await axios.post(`${API_BASE}/users/${userId}/loans/${bookId}`, {}, getConfig());
  return response.data;
};