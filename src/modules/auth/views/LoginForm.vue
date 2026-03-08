<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { login } from '../actions/auth.actions';
import { useAuthStore } from '../../../stores/auth.store'; 

import beeGif from '../../../assets/login-images/bee-login.gif'; 
import shelfLeft from '../../../assets/login-images/shelf-left.png';
import shelfRight from '../../../assets/login-images/shelf-right.png';

const router = useRouter();
const authStore = useAuthStore();

const username = ref('');
const password = ref('');
const errorMsg = ref('');
const loading = ref(false);

const handleLogin = async () => {
  loading.value = true;
  errorMsg.value = ''; 
  
  try {
    const { role, token } = await login(username.value, password.value);
    
    // Call the new "login" action from the store
    authStore.login(token, role);
    
    if (role === 'ADMIN') {
        router.push('/admin');
    } else {
        router.push('/user');
    }

  } catch (error: any) {
    if (error.response && error.response.status === 401) {
        errorMsg.value = 'Invalid username or password';
    } else {
        errorMsg.value = 'Connection error (Check the backend)';
    }
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="flex items-center justify-center min-h-[80vh] gap-10 relative">
    
    <div class="hidden lg:block w-100 animate-float"> 
      <img :src="shelfLeft" 
           class="w-full h-auto transform -rotate-2" 
           style="filter: drop-shadow(15px 15px 10px rgba(0,0,0,0.6));" 
           alt="Left Shelf" />
    </div>

    <div class="bg-black border border-gray-700 p-8 rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden z-10">
        
        <div class="absolute -top-10 -right-10 bg-[#E3A018] w-32 h-32 rounded-full blur-3xl opacity-20"></div>
        <div class="absolute -bottom-10 -left-10 bg-[#E3A018] w-32 h-32 rounded-full blur-3xl opacity-20"></div>

        <div class="text-center mb-8 relative z-10">
            <img :src="beeGif" alt="Bee" class="w-13 h-24 mx-auto mb-2 object-contain" />
            <h2 class="text-3xl font-bold text-white">Welcome</h2>
            <p class="text-gray-400 mt-2">Enter the library</p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-4 relative z-10">
            <div>
                <label class="block text-gray-400 text-sm mb-1">Username</label>
                <input v-model="username" type="text" placeholder="e.g. admin" 
                       class="w-full bg-gray-900 border border-yellow-700/50 text-white p-3 rounded-lg focus:border-[#E3A018] focus:outline-none transition"/>
            </div>
            
            <div>
                <label class="block text-gray-400 text-sm mb-1">Password</label>
                <input v-model="password" type="password" placeholder="••••••" 
                       class="w-full bg-gray-900 border border-yellow-700/50 text-white p-3 rounded-lg focus:border-[#E3A018] focus:outline-none transition"/>
            </div>

            <div v-if="errorMsg" class="bg-red-900/50 text-red-200 text-sm p-2 rounded text-center">
                {{ errorMsg }}
            </div>

            <button type="submit" 
                    :disabled="loading"
                    class="w-full font-bold py-3 rounded-lg transform transition duration-300 mt-6 shadow-[0_0_15px_rgba(227,160,24,0.3)]
                           bg-black text-[#E3A018] border-2 border-[#E3A018]
                           hover:bg-[#E3A018] hover:text-black hover:scale-105 disabled:opacity-50">
                {{ loading ? 'Verifying...' : 'Login' }}
            </button>
        </form>
    </div>

    <div class="hidden lg:block w-100 animate-float" style="animation-delay: 1.5s;"> 
      <img :src="shelfRight" 
           class="w-full h-auto transform rotate-2" 
           style="filter: drop-shadow(-15px 15px 10px rgba(0,0,0,0.6));" 
           alt="Right Shelf" />
    </div>

  </div>
</template>

<style scoped>
@keyframes float {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-90px); } 
    100% { transform: translateY(0px); }
}

.animate-float {
    animation: float 5s ease-in-out infinite; 
}
</style>