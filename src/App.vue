<script setup lang="ts">
import Popup from './components/Popup.vue';
</script>

<template>
  <div>
    <a href="https://brennans.info/" target="_blank">
      <img src="/favicon_adobe_svg.svg" class="logo jobscraper" alt="JobScraper Assistant Logo" />
    </a>
  </div>
   <Popup msg="Created by Sean Brennan"></Popup>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
.logo.jobscraper:hover {
  filter: drop-shadow(0 0 2em #eaf6ff);
}
</style>
