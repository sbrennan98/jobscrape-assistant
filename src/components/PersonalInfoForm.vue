<script setup lang="ts">
import { usePersonalInfoStore } from '../stores/personal_info_store';

// defineProps<{ firstName?: string, lastName?: string }>()
const personalInfoStore = usePersonalInfoStore()
</script>

<template>
  <div class="form">
    <h2>{{"Personal Info Form"}}</h2>
    <p>Fill out your personal info here for autocomplete functionality:</p>

    <input v-model="personalInfoStore.firstName" placeholder="First Name"></input>
    <input v-model="personalInfoStore.lastName" placeholder="Last Name"></input>
    <!-- TODO: Define the rest -->
  </div>
</template>

<style scoped>
.form {
  color: #888;
  border: 2px dashed #888;
  padding: 5px;
}
</style>
