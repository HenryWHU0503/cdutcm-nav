<template>
  <div class="layout-container">
    <SideBar />
    <div class="main-content">
      <TopNav />
      <IntroNav />
      <RouterView v-slot="{ Component, route }">
        <div v-if="Component" :key="route.path" class="page-content">
          <component :is="Component" />
        </div>
      </RouterView>
      <AppFooter />
    </div>
  </div>
  <BottomNav />
  <DialogBox />
</template>

<script setup lang="ts">
import SideBar from './components/SideBar.vue'
import TopNav from './components/TopNav.vue'
import IntroNav from './components/IntroNav.vue'
import AppFooter from './components/AppFooter.vue'
import BottomNav from './components/BottomNav.vue'
import DialogBox from './components/DialogBox.vue'
</script>

<style scoped>
/* The route renders immediately; the animation never controls its visibility. */
@media (prefers-reduced-motion: no-preference) {
  .page-content {
    animation: page-reveal 380ms cubic-bezier(.22, 1, .36, 1);
  }
}

@keyframes page-reveal {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}
</style>
