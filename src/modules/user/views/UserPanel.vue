<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getAvailableBooks, getMyBorrowedBooks, requestLoan, returnBook } from '../actions/user.actions';
import Catalog from '../components/Catalog.vue';
import Backpack from '../components/Backpack.vue';
import Swal from 'sweetalert2'; 

/**
 * Toast configuration for user feedback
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

const activeTab = ref<'catalog' | 'backpack'>('catalog');
const availableBooks = ref<any[]>([]);
const myBooks = ref<any[]>([]);

/**
 * Loads all catalog and user-specific data from the API
 */
const loadAllData = async () => {
    availableBooks.value = await getAvailableBooks();
    myBooks.value = await getMyBorrowedBooks();
};

/**
 * Handles the loan request for a specific book
 */
const handleRequestLoan = async (bookId: number) => {
    const result = await Swal.fire({
        title: 'Borrow this book?',
        text: "It will be added to your borrowed items.",
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#E3A018',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, borrow it',
        cancelButtonText: 'Cancel'
    });

    if(!result.isConfirmed) return; 

    try {
        await requestLoan(bookId);
        Toast.fire({ icon: 'success', title: 'Book borrowed successfully' });
        
        await loadAllData();
        activeTab.value = 'backpack'; 
    } catch (error) { 
        Toast.fire({ icon: 'error', title: 'Could not process the loan' }); 
    }
};

/**
 * Handles the return of a currently borrowed book
 */
const handleReturnBook = async (bookId: number) => {
    const result = await Swal.fire({
        title: 'Finished reading?',
        text: "The book will be available for other readers.",
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#E3A018',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, return it',
        cancelButtonText: 'Keep it'
    });

    if(!result.isConfirmed) return;

    try {
        await returnBook(bookId);
        Toast.fire({ icon: 'success', title: 'Book returned successfully' });
        
        await loadAllData();
    } catch (error) { 
        Toast.fire({ icon: 'error', title: 'Could not process the return' }); 
    }
};

onMounted(loadAllData);
</script>

<template>
    <div class="container mx-auto relative pb-10 pt-8 px-6 lg:px-24">
        
        <div class="flex justify-end gap-2 pr-8 relative z-10 translate-y-1">
            <button @click="activeTab = 'catalog'"
                    :class="['px-6 py-3 rounded-t-xl font-black border-4 transition-colors', 
                             activeTab === 'catalog' 
                             ? 'bg-white text-black border-[#E3A018] border-b-white' 
                             : 'bg-black text-[#E3A018] border-black hover:bg-gray-900']">
                   Catalog
            </button>
            <button @click="activeTab = 'backpack'"
                    :class="['px-6 py-3 rounded-t-xl font-black border-4 transition-colors flex items-center gap-2', 
                             activeTab === 'backpack' 
                             ? 'bg-white text-black border-[#E3A018] border-b-white' 
                             : 'bg-black text-[#E3A018] border-black hover:bg-gray-900']">
                    My Loans
                <span :class="['px-2 py-0.5 rounded-full text-xs font-bold', 
                               activeTab === 'backpack' ? 'bg-[#E3A018] text-black' : 'bg-gray-800 text-yellow-500']">
                    {{ myBooks.length }}
                </span>
            </button>
        </div>

        <div class="bg-white rounded-2xl p-8 shadow-xl border-4 border-[#E3A018] text-black relative z-0 min-h-125">
            
            <div class="mb-8 border-b-2 border-gray-100 pb-4">
                 <h2 class="text-3xl font-black text-gray-800">
                     {{ activeTab === 'catalog' ? 'Explore the Hive' : 'My Loans' }}
                 </h2>
                 <p class="text-gray-500 mt-1">
                     {{ activeTab === 'catalog' ? 'Find your next great adventure.' : 'Books currently keeping you company.' }}
                 </p>
            </div>

            <Catalog v-if="activeTab === 'catalog'" :books="availableBooks" @request="handleRequestLoan" />
            <Backpack v-if="activeTab === 'backpack'" :books="myBooks" @return="handleReturnBook" />
        </div>

    </div>
</template>