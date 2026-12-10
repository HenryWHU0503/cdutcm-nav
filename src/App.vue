<template>
  <div class="layout-container">
    <SideBar />
    <div class="main-content">
      <TopNav />
      <IntroNav />
      <RouterView v-slot="{ Component, route }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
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
.page-enter-active {
  transition: opacity 180ms ease-out, transform 180ms ease-out;
}

.page-leave-active {
  transition: opacity 90ms ease-in;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.page-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: none;
  }

  .page-enter-from,
  .page-leave-to {
    opacity: 1;
    transform: none;
  }
}
</style>
