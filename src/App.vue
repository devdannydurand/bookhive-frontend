<script setup lang="ts">
import Navbar from './modules/layout/components/Navbar.vue';
import Footer from './modules/layout/components/Footer.vue';
</script>

<template>
  <div class="min-h-screen bg-[#E3A018] text-black overflow-x-hidden flex flex-col">
    <Navbar />

    <main class="container-fluid py-8 grow"> 
      <router-view />
    </main>

    <Footer />
  </div>
</template>