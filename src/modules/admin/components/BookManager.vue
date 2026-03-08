<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import iconAdd from '../../../assets/button-and-icons-images/add.png'; 
import iconSearch from '../../../assets/button-and-icons-images/search.png';
import imgTitleBooks from '../../../assets/admin-images/library-management-logo.png';

// Service actions
import { getBooks, saveNewBook, updateBook, deleteBook } from '../actions/books.actions.ts';
import { getUsers, loanBookToUser } from '../actions/users.actions.ts';

// Interfaces
import type { Book } from '../../layout/interfaces/book.ts';
import type { User } from '../../layout/interfaces/user.ts';

// Components
import BookTable from './BookTable.vue';
import LoanModal from './LoanModal.vue';
import EditModal from './EditModal.vue';
import Swal from 'sweetalert2';

/**
 * Toast configuration for notifications using SweetAlert2
 */
const Toast = Swal.mixin({
  toast: true,
  position: 'top-end', 
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.addEventListener('mouseenter', Swal.stopTimer)
    toast.addEventListener('mouseleave', Swal.resumeTimer)
  }
});

const books = ref<Book[]>([]);
const users = ref<User[]>([]); 
const bookSearch = ref('');
const isShowingBookForm = ref(false);

/**
 * Reactive state for book forms, updated to use English property names
 */
const newBook = ref<Book>({ 
    title: '', 
    author: '', 
    isbn: '', 
    publisher: '', 
    publicationYear: 2026, 
    status: 'AVAILABLE' 
} as Book);

const bookInEdition = ref<Book | null>(null);
const bookToLoan = ref<Book | null>(null);

/**
 * Fetches initial data from the API
 */
const loadData = async () => {
    try {
        books.value = await getBooks();
        users.value = await getUsers();
    } catch (e) { 
        console.error("Error loading data:", e); 
    }
};

/**
 * Computed property to filter books based on search input
 */
const filteredBooks = computed(() => {
    if (!bookSearch.value) return books.value;
    const searchLower = bookSearch.value.toLowerCase();
    return books.value.filter(b => 
        b.title.toLowerCase().includes(searchLower) || 
        b.author.toLowerCase().includes(searchLower) || 
        b.isbn.includes(searchLower)
    );
});

/**
 * Persists a new book to the database
 */
const createBook = async () => {
    try {
        await saveNewBook(newBook.value);
        await loadData();
        isShowingBookForm.value = false;
        
        // Reset form with new interface fields
        newBook.value = { 
            title: '', 
            author: '', 
            isbn: '', 
            publisher: '', 
            publicationYear: 2026, 
            status: 'AVAILABLE' 
        } as Book;
        
        Toast.fire({ icon: 'success', title: 'Book added successfully' });
    } catch (e) { 
        Toast.fire({ icon: 'error', title: 'Could not create book' }); 
    }
};

/**
 * Deletes a book after user confirmation
 */
const removeBook = async (id: number) => {
    const result = await Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, delete', 
        cancelButtonText: 'Cancel'
    });

    if (!result.isConfirmed) return;

    try { 
        await deleteBook(id); 
        await loadData(); 
        Toast.fire({ icon: 'success', title: 'Book deleted' });
    } catch (e) { 
        Toast.fire({ icon: 'error', title: 'Could not delete book' }); 
    }
};

/**
 * Prepares a book for editing by creating a deep copy
 */
const editBook = (book: Book) => bookInEdition.value = JSON.parse(JSON.stringify(book));

/**
 * Updates existing book information
 */
const saveEdition = async () => {
    if (!bookInEdition.value?.id) return;
    try {
        await updateBook(bookInEdition.value.id, bookInEdition.value);
        await loadData();
        bookInEdition.value = null;
        Toast.fire({ icon: 'success', title: 'Changes saved successfully' });
    } catch (e) { 
        Toast.fire({ icon: 'error', title: 'Could not save changes' }); 
    }
};

/**
 * Assigns a book to a specific user
 */
const loanBook = async (userId: number) => {
    if (!bookToLoan.value?.id) return;
    try {
        await loanBookToUser(userId, bookToLoan.value.id);
        bookToLoan.value = null;
        await loadData();
        Toast.fire({ icon: 'success', title: 'Book assigned successfully' });
    } catch (e) { 
        Toast.fire({ icon: 'error', title: 'Could not assign book' }); 
    }
};

onMounted(loadData);
</script>

<template>
    <div class="p-6">
        <div class="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            <img :src="imgTitleBooks" alt="Library Management" class="w-64 md:w-80 object-contain" />
            <div class="flex gap-3 w-full md:w-auto">
                <div class="relative flex-1">
                    <img :src="iconSearch" class="absolute left-3 top-3 w-5 h-5 opacity-50" />
                    <input v-model="bookSearch" placeholder="Search..." class="pl-10 p-3 rounded-lg border border-gray-300 outline-none w-full shadow-inner"/>
                </div>
                <button @click="isShowingBookForm = !isShowingBookForm" class="bg-black text-[#E3A018] font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition hover:scale-105">
                    <img :src="iconAdd" class="w-8 h-8" />
                    <span>{{ isShowingBookForm ? 'Close' : 'New Book' }}</span>
                </button>
            </div>
        </div>

        <div v-if="isShowingBookForm" class="mb-6 bg-black p-6 rounded-xl border border-[#E3A018] animate-fade-in-down">
            <form @submit.prevent="createBook" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input v-model="newBook.title" placeholder="Title" required class="p-3 rounded border bg-white text-black outline-none focus:border-[#E3A018]" />
                <input v-model="newBook.author" placeholder="Author" required class="p-3 rounded border bg-white text-black outline-none focus:border-[#E3A018]" />
                <input v-model="newBook.isbn" placeholder="ISBN" required class="p-3 rounded border bg-white text-black outline-none focus:border-[#E3A018]" />
                <input v-model="newBook.publisher" placeholder="Publisher" required class="p-3 rounded border bg-white text-black outline-none focus:border-[#E3A018]" />
                <button type="submit" class="col-span-1 md:col-span-2 bg-[#E3A018] text-black font-black py-3 rounded hover:scale-[1.02] transition shadow-lg">Save</button>
            </form>
        </div>

        <BookTable 
            :books="filteredBooks" 
            @loan="bookToLoan = $event" 
            @edit="editBook" 
            @remove="removeBook" 
        />

        <LoanModal 
            v-if="bookToLoan" 
            :book="bookToLoan" 
            :users="users" 
            @close="bookToLoan = null" 
            @confirm="loanBook" 
        />

        <EditModal 
            v-if="bookInEdition" 
            :book="bookInEdition" 
            @close="bookInEdition = null" 
            @save="saveEdition" 
        />
    </div>
</template>