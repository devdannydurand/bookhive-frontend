import axios from 'axios';

const API_BASE = 'http://localhost:8080';

/**
 * Authenticates the user in the system and determines their role based on route access permissions.
 *
 * @param username User's username.
 * @param password User's password.
 * @returns Object containing the assigned role ('ADMIN' or 'USER') and the authorization token.
 * @throws Error if credentials are invalid or there are connection issues.
 */
export const login = async (username: string, password: string) => {
    const authHeader = 'Basic ' + btoa(`${username}:${password}`);
    const config = { headers: { 'Authorization': authHeader } };

    try {
        // Access verification for profiles with administrative privileges.
        await axios.get(`${API_BASE}/admin/books`, config);
        return { role: 'ADMIN', token: authHeader };

    } catch (error: any) {
        // Handling 403 error: User is authenticated but lacks administration permissions.
        // Proceeding to verify if they have access as a standard user.
        if (error.response && error.response.status === 403) {
            await axios.get(`${API_BASE}/users/books/available`, config);
            return { role: 'USER', token: authHeader };
        }
        
        throw error;
    }
};