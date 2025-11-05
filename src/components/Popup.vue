<script setup lang="ts">
import { ref } from 'vue'
import PersonalInfoForm from './PersonalInfoForm.vue'
import { usePersonalInfoStore } from '../stores/personal_info_store';

defineProps<{ msg: string }>()
const personalInfoStore = usePersonalInfoStore()

const count = ref(0)

const showForm = ref(false);
</script>

<template>
  <h1>{{ personalInfoStore.isPopulated() ? `${personalInfoStore.firstName}'s Job Scraper Tool` : "Begin by entering your personal information" }}</h1>

  <h2>{{ personalInfoStore.firstName.length }}</h2>

  <div class="card">
    <button type="button" @click="count++">count is {{ count }}</button>
    <button type="button" @click="showForm = !showForm">Personal Information</button>
    <PersonalInfoForm v-if="showForm"></PersonalInfoForm>
  </div>
  
  <footer>
    {{ msg }}
    <br></br>
    <a href="https://brennans.info/" target="_blank">
      <img src="../assets/brennans_favicon.ico" class="logo" alt="Brennans.Info Logo" width="50px" />
    </a>
  </footer>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
