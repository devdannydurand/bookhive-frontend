import axios from 'axios';

const API_BASE = 'http://localhost:8080';

// Mock ID for current user (to be replaced by dynamic ID in production)
const USER_ID = 3; 

/**
 * Generates the authorization configuration for user-level HTTP requests.
 * @returns An object containing the Authorization header with the stored token.
 */
const getConfig = () => ({
  headers: { 'Authorization': localStorage.getItem('auth') }
});

/**
 * Fetches all books currently available for loan in the library.
 * @returns A promise with the array of available Book objects.
 */
export const getAvailableBooks = async () => {
    try {
        // Updated route: /usuarios/libros/disponibles -> /users/books/available
        const res = await axios.get(`${API_BASE}/users/books/available`, getConfig());
        return res.data;
    } catch (error) {
        console.error("Error loading book catalog:", error);
        return [];
    }
};

/**
 * Retrieves the list of books currently borrowed by the user.
 * @returns A promise with the user's borrowed books (their "backpack").
 */
export const getMyBorrowedBooks = async () => {
    try {
        // Updated route: /usuarios/ID/prestamos -> /users/ID/loans
        const res = await axios.get(`${API_BASE}/users/${USER_ID}/loans`, getConfig());
        return res.data;
    } catch (e) {
        console.error("Error loading user's borrowed books:", e);
        return [];
    }
};

/**
 * Requests a new loan for a specific book.
 * @param bookId Unique identifier of the book to be borrowed.
 * @returns A promise with the loan response data.
 */
export const requestLoan = async (bookId: number) => {
    // Updated route: /usuarios/ID/prestamos/ID -> /users/ID/loans/ID
    const res = await axios.post(`${API_BASE}/users/${USER_ID}/loans/${bookId}`, {}, getConfig());
    return res.data;
};

/**
 * Processes the return of a borrowed book.
 * @param bookId Unique identifier of the book to be returned.
 * @returns A promise with the return confirmation data.
 */
export const returnBook = async (bookId: number) => {
    // Updated route: /usuarios/ID/devoluciones/ID -> /users/ID/returns/ID
    const res = await axios.post(`${API_BASE}/users/${USER_ID}/returns/${bookId}`, {}, getConfig());
    return res.data;
};