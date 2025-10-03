<script setup></script>

<template>
  <div class="bg-[#0D1117] text-[#C9D1D9] font-poppins">
    <header class="bg-[#0D1117]/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50">
      <div class="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" class="text-xl font-bold text-white"> Bintang Akmal Kurniawan. </a>
        <nav class="hidden md:flex space-x-8">
          <a href="#tentang" class="text-[#8B949E] hover:text-[#3B82F6] transition-colors pt-2">Tentang</a>
          <a href="#portofolio" class="text-[#8B949E] hover:text-[#3B82F6] transition-colors pt-2">Portofolio</a>
          <a href="#kontak" class="bg-[#3B82F6] text-white px-4 py-2 rounded-md hover:bg-[#3B82F6]-hover transition-colors">Hubungi Saya</a>
        </nav>
        <button class="md:hidden text-white">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </header>
    <RouterView />
  </div>
</template>

<style scoped></style>
