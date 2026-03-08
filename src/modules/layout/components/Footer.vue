<script setup lang="ts">
import footerShelfImage from '../../../assets/footer-image.png';
</script>

<template>
    <footer class="bg-black text-white py-12 mt-10 border-t-4 border-[#000000]">
        <div class="container mx-auto px-4 flex flex-col md:flex-row justify-center items-center md:items-start gap-12 md:gap-32">
            
            <div class="space-y-5 text-center md:text-left opacity-80">
                <h3 class="text-[#E3A018] font-bold text-lg mb-2 uppercase tracking-wider">BookHive</h3>
                <a href="#" class="block text-gray-400 hover:text-white transition hover:translate-x-1"> Location</a>
                <a href="#" class="block text-gray-400 hover:text-white transition hover:translate-x-1"> About Us</a>
                <a href="#" class="block text-gray-400 hover:text-white transition hover:translate-x-1"> Shipping & Returns</a>
                <a href="#" class="block text-gray-400 hover:text-white transition hover:translate-x-1"> Contact</a>
            </div>

            <div class="space-y-5 text-center md:text-left opacity-80">
                <h3 class="text-[#E3A018] font-bold text-lg mb-2 uppercase tracking-wider">Legal & Help</h3>
                <a href="#" class="block text-gray-400 hover:text-white transition hover:translate-x-1"> Join the Swarm</a>
                <a href="#" class="block text-gray-400 hover:text-white transition hover:translate-x-1"> Terms & Conditions</a>
                <a href="#" class="block text-gray-400 hover:text-white transition hover:translate-x-1"> Privacy Policy</a>
                <a href="#" class="block text-gray-400 hover:text-white transition hover:translate-x-1"> FAQ</a>
            </div>
            
            <div class="flex justify-center transition-transform duration-500 hover:scale-105">
                <img :src="footerShelfImage" alt="BookHive Branding" class="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-[0_0_20px_rgba(227,160,24,0.4)]" />
            </div>

        </div>

        <div class="text-center text-gray-600 text-sm mt-10 pt-4 border-t border-gray-900">
            © 2026 BookHive. All rights reserved. Created by Danny Daniel Durand Alayo.
        </div>
    </footer>
</template>