import type { Book } from './book.ts';

/**
 * Represents a User entity in the system.
 */
export interface User {
  id?: number;
  name: string;      
  role: string;       
  books?: Book[]; 
}