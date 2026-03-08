<script setup lang="ts">
import type { Book } from '../../layout/interfaces/book.ts';

/**
 * Modal component for editing existing book records.
 * * Props:
 * - book: The book object currently being edited.
 * * Emits:
 * - close: Closes the modal without saving.
 * - save: Persists the changes to the database.
 */

defineProps<{ book: Book }>();
const emit = defineEmits(['close', 'save']);
</script>

<template>
  <Teleport to="body">
    <div class="fixed inset-0 bg-black/60 backdrop-blur-sm z-9999 flex items-center justify-center p-4">
      <div class="bg-white w-full max-w-2xl rounded-2xl p-8 shadow-2xl">
        <h3 class="text-2xl font-black mb-6">Edit Book</h3>
        
        <form @submit.prevent="emit('save')" class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex flex-col gap-1">
            <label class="text-xs font-bold text-gray-500 uppercase ml-1">Title</label>
            <input v-model="book.title" class="p-3 rounded border focus:border-orange-500 outline-none" required placeholder="Title" />
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-xs font-bold text-gray-500 uppercase ml-1">Author</label>
            <input v-model="book.author" class="p-3 rounded border focus:border-orange-500 outline-none" required placeholder="Author" />
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-xs font-bold text-gray-500 uppercase ml-1">ISBN</label>
            <input v-model="book.isbn" class="p-3 rounded border focus:border-orange-500 outline-none" required placeholder="ISBN" />
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-xs font-bold text-gray-500 uppercase ml-1">Publisher</label>
            <input v-model="book.publisher" class="p-3 rounded border focus:border-orange-500 outline-none" required placeholder="Publisher" />
          </div>

          <div class="col-span-2 flex justify-end gap-3 mt-4">
            <button type="button" @click="emit('close')" class="px-6 py-2 rounded-lg hover:bg-gray-100 transition">
              Cancel
            </button>
            <button type="submit" class="bg-orange-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-600 transition shadow-md">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>