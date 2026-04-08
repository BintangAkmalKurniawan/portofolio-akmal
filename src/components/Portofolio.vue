<template>
  <section id="portofolio" class="py-20">
    <div class="container mx-auto px-6">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-white">Karya-Karya Saya</h2>
        <p class="text-[#8B949E] mt-2">Berikut adalah beberapa proyek yang telah saya kerjakan.</p>
      </div>
      <!-- Project -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="data in dataProject" :key="data.id" :alt="data.title" class="bg-[#161B22] rounded-lg overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300 shadow-lg">
          <img :src="data.image" :alt="data.title" class="w-full h-48 bg-amber-50 object-cover group-hover:opacity-75 transition-opacity" />
          <div class="p-6">
            <h3 class="text-xl font-bold text-white mb-2">{{ data.title }}</h3>
            <p class="text-[#8B949E] text-sm mb-4">{{ maxDesc(data.desc) }}</p>
            <div class="flex justify-between items-center">
              <button @click="openModal(data)" class="font-semibold text-[#3B82F6] hover:text-[#3B82F6] transition-colors">Lihat Detail &rarr;</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <DetailProject :show="isModalOpen" :project="selectedProject" @close="closeModal" />
  </section>
</template>

<script setup>
import { ref } from "vue";
import { dataProject } from "../assets/dataProject.js";
import DetailProject from "./DetailProject.vue";

const isModalOpen = ref(false);
const selectedProject = ref(null);

const maxDesc = (text, limit = 100) => {
  return text.length > limit ? text.substring(0, limit) + "..." : text;
};

const openModal = (project) => {
  isModalOpen.value = true;
  selectedProject.value = project;
};

const closeModal = () => {
  isModalOpen.value = false;
  selectedProject.value = null;
};
</script>
