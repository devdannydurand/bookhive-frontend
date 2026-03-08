<script setup lang="ts">
import { ref } from 'vue';
import BookManager from '../components/BookManager.vue';
import UserManager from '../components/UserManager.vue';

const currentView = ref<'books' | 'users'>('books');
</script>

<template>
    <div class="container mx-auto relative pb-10 pt-8 px-6 lg:px-60">
        
        <div class="flex justify-end gap-2 pr-8 relative z-10 translate-y-1">
            <button @click="currentView = 'books'"
                    :class="['px-6 py-3 rounded-t-xl font-black border-4 transition-colors', 
                             currentView === 'books' 
                             ? 'bg-white text-black border-[#E3A018] border-b-white' 
                             : 'bg-black text-[#E3A018] border-black hover:bg-gray-900']">
                   Catalog
            </button>
            <button @click="currentView = 'users'"
                    :class="['px-6 py-3 rounded-t-xl font-black border-4 transition-colors', 
                             currentView === 'users' 
                             ? 'bg-white text-black border-[#E3A018] border-b-white' 
                             : 'bg-black text-[#E3A018] border-black hover:bg-gray-900']">
                   Users
            </button>
        </div>

        <div class="bg-white rounded-2xl p-8 shadow-xl border-4 border-[#E3A018] text-black relative z-0">
            <BookManager v-if="currentView === 'books'" />
            <UserManager v-if="currentView === 'users'" />
        </div>

    </div>
</template>