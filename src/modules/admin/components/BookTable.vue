<script setup lang="ts">
import type { Book } from '../../layout/interfaces/book.ts';
import iconLoan from '../../../assets/button-and-icons-images/loan.png';
import iconEdit from '../../../assets/button-and-icons-images/edit.png';
import iconDelete from '../../../assets/button-and-icons-images/delete.png';
import iconLock from '../../../assets/button-and-icons-images/lock.png';

/**
 * Table component to display books with their respective actions.
 * Properties:
 * - books: Array of Book objects to be rendered.
 * Emits:
 * - loan: Triggered when the loan action is initiated.
 * - edit: Triggered to open the book editing modal.
 * - remove: Triggered to delete a book record.
 */

defineProps<{ books: Book[] }>();
const emit = defineEmits(['loan', 'edit', 'remove']);
</script>

<template>
  <div class="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
    <table class="w-full text-left border-collapse">
      <thead>
        <tr class="bg-black text-[#E3A018]">
          <th class="p-4">ID</th>
          <th class="p-4">Title</th>
          <th class="p-4">Author</th>
          <th class="p-4 text-center">Status</th>
          <th class="p-4 text-center">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="book in books" :key="book.id" class="border-b hover:bg-yellow-50 transition-colors">
          <td class="p-4 text-gray-400">#{{ book.id }}</td>
          <td class="p-4 font-bold">{{ book.title }}</td>
          <td class="p-4">{{ book.author }}</td>
          <td class="p-4 text-center">
            <span :class="{
                'bg-green-100 text-green-800': book.status === 'AVAILABLE', 
                'bg-red-100 text-red-800': book.status === 'BORROWED',
                'bg-orange-100 text-orange-800 border-orange-200': book.status === 'RESERVED'
            }" class="px-3 py-1 rounded-full font-bold text-xs uppercase">
              {{ book.status }}
            </span>
          </td>
          <td class="p-4 text-center flex justify-center gap-2">
            <template v-if="book.status === 'AVAILABLE'">
                <button @click="emit('loan', book)" title="Loan Book" class="bg-blue-100 p-2 rounded-lg hover:scale-110 transition">
                  <img :src="iconLoan" class="w-5 h-5"/>
                </button>
                <button @click="emit('edit', book)" title="Edit Book" class="bg-orange-100 p-2 rounded-lg hover:scale-110 transition">
                  <img :src="iconEdit" class="w-5 h-5"/>
                </button>
                <button @click="emit('remove', book.id)" title="Delete Book" class="bg-red-100 p-2 rounded-lg hover:scale-110 transition">
                  <img :src="iconDelete" class="w-5 h-5"/>
                </button>
            </template>
            
            <template v-else>
                <button disabled title="Locked" class="bg-gray-100 opacity-50 p-2 rounded-lg cursor-not-allowed">
                  <img :src="iconLock" class="w-5 h-5"/>
                </button>
            </template>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>