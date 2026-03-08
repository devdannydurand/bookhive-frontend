<script setup lang="ts">
/**
 * Component to display the available books for regular users.
 * Allows users to request a loan for any available title.
 */

// We define props using the interface 'books' (title, author, etc. in English)
defineProps<{ books: any[] }>();
defineEmits<{ (e: 'request', id: number): void }>();
</script>

<template>
  <div>
    <div v-if="books.length === 0" class="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
        <span class="text-6xl mb-4 opacity-100">🍯</span>
        <h3 class="text-xl font-bold text-gray-600">Oops, the hive is empty...</h3>
        <p class="text-gray-400">All books are currently being read by others.</p>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div v-for="book in books" :key="book.id" 
             class="group flex flex-col bg-black rounded-2xl border-2 border-gray-800 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#E3A018]/20 hover:border-[#E3A018] transition-all duration-300 transform hover:-translate-y-1">
            
            <div class="bg-gray-900 p-4 border-b border-gray-800 flex justify-between items-start">
                <div class="bg-green-500/20 text-green-400 text-[10px] font-black tracking-widest px-3 py-1 rounded-full border border-green-500/30">
                    AVAILABLE
                </div>
                <span class="text-gray-500 text-xs font-mono">#{{ book.id }}</span>
            </div>
            
            <div class="p-6 grow flex flex-col">
                <h3 class="text-xl font-black text-white leading-tight mb-2 line-clamp-2">{{ book.title }}</h3>
                <p class="text-gray-400 text-sm mb-6 grow font-medium"> {{ book.author }}</p>
                
                <button @click="$emit('request', book.id)" 
                        class="w-full bg-[#E3A018] text-black font-black py-3 rounded-xl hover:bg-yellow-400 hover:shadow-lg transition-all active:scale-95 flex justify-center items-center gap-2">
                    <span>Request Loan</span>
                    <span class="text-lg group-hover:translate-x-1 transition-transform">→</span>
                </button>
            </div>
        </div>
    </div>
  </div>
</template>