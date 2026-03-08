export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  publicationYear: number;
  publisher: string;
  status: 'AVAILABLE' | 'BORROWED' | 'RESERVED';
}