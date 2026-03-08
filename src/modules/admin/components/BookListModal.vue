<script setup lang="ts">
import { ref, computed } from 'vue';
import type { User } from '../../layout/interfaces/user.ts';

/**
 * Component to display a modal with the list of books borrowed by a specific user.
 * Implements filtering by title and author.
 */

const props = defineProps<{ user: User | null }>();
const emit = defineEmits(['close']);

const searchQuery = ref('');

/**
 * Computed property to filter the user's book list based on the search query.
 */
const filteredBooks = computed(() => {
  // Accessing the new 'books' field from the User interface
  const list = props.user?.books || [];
  if (!searchQuery.value) return list;
  
  const searchLower = searchQuery.value.toLowerCase();
  
  // Filtering using the new 'title' and 'author' fields from the Book interface
  return list.filter(book => 
    book.title.toLowerCase().includes(searchLower) || 
    book.author.toLowerCase().includes(searchLower)
  );
});
</script>

<template>
  <Teleport to="body">
    <div v-if="user" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-9999 flex items-center justify-center p-4">
      <div class="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl">
        
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-2xl font-black">{{ user.name }}'s Books</h3>
          <button @click="emit('close')" class="text-gray-400 text-2xl font-bold">✕</button>
        </div>

        <div class="relative mb-4">
          <img src="../../../assets/button-and-icons-images/search.png" class="absolute left-3 top-3 w-5 h-5 opacity-50" />
          <input v-model="searchQuery" placeholder="Filter by title or author..." 
                 class="pl-10 p-3 rounded-lg border border-gray-300 outline-none w-full shadow-inner"/>
        </div>

        <div v-if="filteredBooks.length > 0" class="space-y-3 max-h-80 overflow-y-auto pr-2">
          <div v-for="book in filteredBooks" :key="book.id" class="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border">
            <span class="text-2xl">📖</span>
            <div>
              <p class="font-bold">{{ book.title }}</p>
              <p class="text-xs text-gray-400">{{ book.author }}</p>
            </div>
          </div>
        </div>
        <div v-else class="text-center py-10 bg-gray-50 rounded-xl border border-dashed text-gray-500">
          {{ user.books?.length === 0 ? 'No borrowed books.' : 'No matches found.' }}
        </div>
        
        <button @click="emit('close')" class="w-full mt-6 bg-black text-white py-3 rounded-lg font-bold">Close</button>
      </div>
    </div>
  </Teleport>
</template>