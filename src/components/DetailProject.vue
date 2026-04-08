<template>
  <div v-if="show && project" class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
    <div class="bg-[#161B22] w-full max-w-7xl rounded-xl shadow-2xl overflow-hidden relative">
      <!-- Tombol close -->
      <button @click="$emit('close')" class="absolute top-4 right-4 text-5xl text-black hover:text-red-400">&times;</button>

      <!-- Gambar -->
      <img :src="project.image" :alt="project.title" class="w-full bg-amber-50 h-64 object-cover" />

      <!-- Konten -->
      <div class="p-6">
        <h2 class="text-2xl font-bold text-white mb-4">
          {{ project.title }}
        </h2>
        <!-- Deskripsi -->
        <p class="text-[#8B949E] leading-relaxed mb-6">
          {{ project.desc }}
        </p>

        <!-- Story -->
        <p class="text-[#8B949E] text-[19px] mb-4">
          Cerita saya di <span class="text-white">{{ project.title }}</span>
        </p>
        <p class="text-[#8B949E] leading-relaxed mb-6">
          {{ project.story }}
        </p>

        <div class="flex gap-4">
          <a :href="project.link" target="_blank" class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"> Kunjungi Website </a>

          <button @click="$emit('close')" class="border border-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition">Tutup</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  project: {
    type: Object,
    default: null,
  },
});

defineEmits(["close"]);
</script>
