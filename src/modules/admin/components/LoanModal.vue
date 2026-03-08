<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Book } from '../../layout/interfaces/book';
import type { User } from '../../layout/interfaces/user';

/**
 * Modal component for assigning a book to a specific user.
 * * Props:
 * - book: The book object to be loaned.
 * - users: List of available users in the system.
 */

const props = defineProps<{ book: Book | null, users: User[] }>();
const emit = defineEmits(['close', 'confirm']);

const searchQuery = ref('');

/**
 * Filters the user list based on the search input using the new 'name' property.
 */
const filteredUsers = computed(() => {
  if (!searchQuery.value) return props.users;
  const searchLower = searchQuery.value.toLowerCase();
  
  // Updated: Using u.name instead of u.nombre
  return props.users.filter(u => 
    u.name.toLowerCase().includes(searchLower)
  );
});
</script>

<template>
  <Teleport to="body">
    <div class="fixed inset-0 bg-black/60 backdrop-blur-sm z-9999 flex items-center justify-center p-4">
      <div class="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl">
        
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold">Assign "{{ book?.title }}"</h3>
          <button @click="emit('close')" class="text-gray-400 text-xl">✕</button>
        </div>

        <div class="relative mb-4">
          <input v-model="searchQuery" 
                 placeholder="Search user by name..." 
                 class="w-full p-3 rounded-lg border border-gray-300 outline-none focus:border-[#E3A018] shadow-inner" />
        </div>

        <div class="max-h-60 overflow-y-auto border rounded-lg divide-y bg-gray-50">
          <div v-for="u in filteredUsers" 
               :key="u.id" 
               class="p-3 hover:bg-yellow-50 flex justify-between items-center cursor-pointer transition-colors" 
               @click="emit('confirm', u.id)">
            <span class="font-bold text-gray-800">{{ u.name }}</span>
            <span class="text-xs bg-black text-[#E3A018] font-bold px-3 py-1 rounded-full uppercase">Assign</span>
          </div>
          
          <div v-if="filteredUsers.length === 0" class="p-8 text-center text-gray-400 text-sm italic">
            No users found matching your search.
          </div>
        </div>

        <button @click="emit('close')" class="w-full mt-4 py-2 text-gray-500 font-bold hover:text-black transition">
          Cancel
        </button>
      </div>
    </div>
  </Teleport>
</template>