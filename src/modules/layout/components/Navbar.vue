<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
import Swal from 'sweetalert2'; 
import { useAuthStore } from '../../../stores/auth.store';
import logoImg from '../../../assets/bookhive-logo.png'; 
import adminQueen from '../../../assets/admin-images/admin-page-queen-bee.png';
import userBee from '../../../assets/user-images/user-page-bee.png';

/**
 * Navbar component that handles navigation and session management.
 * Provides specific views for Admin, User, and Home routes.
 */

const route = useRoute(); 
const router = useRouter(); 
const authStore = useAuthStore();

const goToLogin = () => router.push('/login');
const goToHome = () => router.push('/');

/**
 * Handles user logout with a professional confirmation dialog.
 */
const handleLogout = () => {
    Swal.fire({
        title: 'Leaving so soon?',
        text: 'You are about to leave the hive.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#E3A018',
        confirmButtonText: 'Yes, logout',
        cancelButtonText: 'Stay here'
    }).then((result) => {
        if (result.isConfirmed) {
            // Updated to use the new "logout" action from your store
            authStore.logout();
            
            router.push('/');
            
            Swal.fire({
                title: 'Logged out!',
                text: 'You have successfully left the hive. See you soon!',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}
</script>

<template>
    <nav class="bg-black p-4 border-b border-gray-800 flex justify-between items-center sticky top-0 z-50 shadow-lg">
      <div class="flex items-center cursor-pointer select-none hover:opacity-80 transition" @click="goToHome">
        <img :src="logoImg" alt="BookHive Logo" class="h-16 w-auto object-contain" />
      </div>
      
      <div class="flex items-center gap-6">
        <template v-if="route.name === 'admin'">
             <div class="hidden md:flex items-center gap-4">
                 <div class="w-14 h-14 bg-[#E3A018] rounded-full flex items-center justify-center border-2 border-yellow-600 shadow-md p-1">
                     <img :src="adminQueen" class="w-full h-full object-contain drop-shadow-sm" alt="Admin Queen" />
                 </div>
                 <span class="text-yellow-500 font-bold text-xl tracking-wide">Admin Panel</span>
             </div>
             <button @click="handleLogout" class="bg-red-600 text-white font-bold px-4 py-1 rounded transition-transform hover:scale-110 uppercase text-xs">Logout</button>
        </template>

        <template v-else-if="route.name === 'user'">
             <div class="hidden md:flex items-center gap-4">
                 <div class="w-14 h-14 bg-[#E3A018] rounded-full flex items-center justify-center border-2 border-yellow-600 shadow-md p-1">
                     <img :src="userBee" class="w-full h-full object-contain drop-shadow-sm" alt="User Bee" />
                 </div>
                 <span class="text-yellow-500 font-bold text-xl tracking-wide">Reader Page</span>
             </div>
             <button @click="handleLogout" class="bg-red-600 text-white font-bold px-4 py-1 rounded transition-transform hover:scale-110 uppercase text-xs">Logout</button>
        </template>

        <template v-else-if="route.name === 'home'">
            <button @click="goToLogin" class="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-gray-200 transition shadow-lg transform hover:scale-105">Login</button>
        </template>

      </div>
    </nav>
</template>