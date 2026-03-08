<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';

import iconAdd from '../../../assets/button-and-icons-images/add.png'; 
import iconSearch from '../../../assets/button-and-icons-images/search.png';
import imgTitleUsers from '../../../assets/admin-images/user-management-logo.png';

import { getUsers, saveNewUser } from '../actions/users.actions.ts';

import type { User } from '../../layout/interfaces/user.ts';

import UserTable from './UserTable.vue';
import BookListModal from './BookListModal.vue';
import Swal from 'sweetalert2'; 

/**
 * Toast notification configuration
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

const users = ref<User[]>([]);
const searchUser = ref('');
const isShowingUserForm = ref(false);

/**
 * Initial state for new user registration
 * Property names updated to match English interface
 */
const newUser = ref<User>({ name: '', role: 'STUDENT' } as User);
const selectedUser = ref<User | null>(null);

/**
 * Fetches users from the database on component mount
 */
const loadUsers = async () => {
    try { 
        users.value = await getUsers(); 
    } catch (e) { 
        console.error("Error loading users", e); 
    }
};

/**
 * Filters the user list based on name or role
 */
const filteredUsers = computed(() => {
    if (!searchUser.value) return users.value;
    const searchLower = searchUser.value.toLowerCase();
    
    // Updated: Using u.name and u.role instead of nombre/rol
    return users.value.filter(u => 
        u.name.toLowerCase().includes(searchLower) || 
        u.role.toLowerCase().includes(searchLower)
    );
});

/**
 * Handles the creation of a new user
 */
const createUser = async () => {
    try {
        await saveNewUser(newUser.value);
        await loadUsers();
        isShowingUserForm.value = false;
        
        // Reset form
        newUser.value = { name: '', role: 'STUDENT' } as User;
        
        Toast.fire({ 
            icon: 'success', 
            title: 'User created successfully' 
        });
    } catch (e) { 
        Toast.fire({ 
            icon: 'error', 
            title: 'Could not create user' 
        }); 
    }
};

onMounted(loadUsers);
</script>

<template>
    <div>
        <div class="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            
            <img :src="imgTitleUsers" alt="Hive Users" class="md:w-70 object-contain" />
            
            <div class="flex gap-3 w-full md:w-auto">
                <div class="relative flex-1">
                    <img :src="iconSearch" class="absolute left-3 top-3 w-5 h-5 opacity-50" />
                    <input v-model="searchUser" placeholder="Search user..." class="pl-10 p-3 rounded-lg border border-gray-300 outline-none w-full shadow-inner"/>
                </div>
                <button @click="isShowingUserForm = !isShowingUserForm" class="bg-black text-[#E3A018] font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition hover:scale-105">
                    <img :src="iconAdd" class="w-8 h-8" />
                    <span>{{ isShowingUserForm ? 'Close' : 'New User' }}</span>
                </button>
            </div>
        </div>

     <div v-if="isShowingUserForm" class="mb-6 bg-black p-6 rounded-xl border border-[#E3A018] animate-fade-in-down">
        <form @submit.prevent="createUser" class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input v-model="newUser.name" placeholder="Full name" required class="p-3 rounded border bg-white text-black outline-none focus:border-[#E3A018]" />
            
            <select v-model="newUser.role" class="p-3 rounded border bg-white text-black outline-none focus:border-[#E3A018]">
                <option value="STUDENT">Student</option>
                <option value="TEACHER">Teacher</option>
                <option value="ADMIN">Admin</option>
            </select>
            <button type="submit" class="col-span-1 md:col-span-2 bg-[#E3A018] text-black font-black py-3 rounded hover:scale-[1.02] transition shadow-lg">Register</button>
        </form>
    </div>

        <UserTable 
            :users="filteredUsers" 
            @viewLoans="selectedUser = $event" 
        />

        <BookListModal 
            :user="selectedUser" 
            @close="selectedUser = null" 
        />
    </div>
</template>

<style scoped>
.animate-fade-in-down { animation: fadeInDown 0.3s ease-out; }
@keyframes fadeInDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
</style>