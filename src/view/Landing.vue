<script setup>
import Tentang from "../components/Tentang.vue";
import Portofolio from "../components/Portofolio.vue";
import Myself from "../components/Myself.vue";
</script>

<template>
  <section id="hero" class="min-h-screen flex items-center justify-center text-center px-6">
    <div class="max-w-4xl">
      <h1 class="text-4xl md:text-6xl font-bold leading-tight mb-4 text-white">Mengubah Ide Menjadi Karya Digital yang <span class="text-[#3B82F6]">Memukau</span></h1>
      <p class="text-lg md:text-xl text-[#8B949E] mb-8">Saya Bintang Akmal Kurniawan, seorang Mahasiswa yang bersemangat dalam menciptakan solusi digital yang fungsional.</p>
      <div class="flex justify-center gap-4">
        <a href="#portofolio" class="bg-[#3B82F6] text-white font-semibold px-8 py-3 rounded-md hover:bg-[#3B82F6] transition-transform duration-300 hover:scale-105"> Lihat Portofolio </a>
        <a href="#kontak" class="border border-[#3B82F6] text-[#3B82F6] font-semibold px-8 py-3 rounded-md hover:bg-[#3B82F6] hover:text-white transition-all duration-300"> Hubungi Saya </a>
      </div>
    </div>
  </section>
  <Tentang />
  <Portofolio />
  <Myself />
</template>
