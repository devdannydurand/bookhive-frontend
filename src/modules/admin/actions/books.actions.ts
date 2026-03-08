import axios from 'axios';
import type { Book } from '../../layout/interfaces/book';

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
 * Fetches all books from the administrative endpoint.
 * @returns A promise with the array of Book objects.
 */
export const getBooks = async () => {
  // Updated route from /admin/libros to /admin/books
  const response = await axios.get(`${API_BASE}/admin/books`, getConfig());
  return response.data;
};

/**
 * Persists a new book record in the system.
 * @param book The Book object to be saved.
 * @returns A promise with the saved book data.
 */
export const saveNewBook = async (book: Book) => {
  // Updated route from /admin/libros to /admin/books
  const response = await axios.post(`${API_BASE}/admin/books`, book, getConfig());
  return response.data;
};

/**
 * Updates an existing book record by its ID.
 * @param id The unique identifier of the book.
 * @param book The updated Book object.
 * @returns A promise with the updated record.
 */
export const updateBook = async (id: number, book: Book) => {
  // Updated route from /admin/libros to /admin/books
  const response = await axios.put(`${API_BASE}/admin/books/${id}`, book, getConfig());
  return response.data;
};

/**
 * Removes a book record from the system.
 * @param id The unique identifier of the book to delete.
 */
export const deleteBook = async (id: number) => {
  // Updated route from /admin/libros to /admin/books
  const response = await axios.delete(`${API_BASE}/admin/books/${id}`, {
    ...getConfig(),
    data: {} 
  });
  return response.data;
};