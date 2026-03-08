<script setup lang="ts">
/**
 * Component to display the user's personal collection of borrowed books.
 * Allows the user to return books to the library hive.
 */

defineProps<{ books: any[] }>();
defineEmits<{ (e: 'return', id: number): void }>();
</script>

<template>
  <div>
    <div v-if="books.length === 0" class="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
        <span class="text-6xl mb-4">🍯</span>
        <h3 class="text-xl font-bold text-gray-600">Your backpack is super light</h3>
        <p class="text-gray-400 mt-2">Go to the catalog and fill it with knowledge!</p>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-8">
        <div v-for="book in books" :key="book.id" 
             class="group min-h-35 bg-black p-6 rounded-2xl border-2 border-gray-800 shadow-sm hover:shadow-xl hover:shadow-[#E3A018]/20 hover:border-[#E3A018] transition-all duration-300 flex flex-col sm:flex-row justify-between items-center gap-4 relative">
            
            <div class="absolute left-0 top-0 bottom-0 w-2 bg-[#E3A018] rounded-l-xl group-hover:w-3 transition-all z-20"></div>

            <div class="absolute -top-9 -right-9 flex flex-col items-center transition-all duration-500 pointer-events-none group-hover:-translate-y-3 z-30">
                <span class="text-7xl relative z-10 drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)] opacity-90">🐝</span>
                <span class="text-4xl -mt-6 relative z-20 drop-shadow-xl transform -rotate-12 translate-x-2">📘</span>
            </div>

            <div class="pl-4 w-full z-10 relative">
                <div class="flex items-center gap-2 mb-2 mt-2 sm:mt-0">
                    <span class="bg-[#E3A018]/20 text-[#E3A018] text-[10px] font-black tracking-widest px-3 py-1 rounded-full border border-[#E3A018]/30">
                        CURRENTLY READING
                    </span>
                </div>
                <h3 class="font-black text-xl text-white pr-16">{{ book.title }}</h3>
                <p class="text-gray-400 text-sm mt-1">✍️ {{ book.author }}</p>
            </div>
            
            <button @click="$emit('return', book.id)" 
                    class="relative z-10 w-full sm:w-auto shrink-0 bg-black/60 backdrop-blur-md border-2 border-red-500 text-red-500 hover:bg-red-600 hover:text-white px-6 py-2.5 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 mt-4 sm:mt-0">
                <span>Return Book</span>            
            </button>
        </div>
    </div>
  </div>
</template>