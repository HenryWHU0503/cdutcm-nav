<template>
  <div class="layout-container">
    <SideBar />
    <div class="main-content">
      <TopNav />
      <IntroNav />
      <RouterView v-slot="{ Component, route }">
        <Transition name="page" mode="out-in">
          <div v-if="Component" :key="route.path" class="page-content">
            <component :is="Component" />
          </div>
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
.page-content {
  --page-enter-duration: 240ms;
  --page-enter-offset: 8px;
}

@media (min-width: 768px) {
  .page-content {
    --page-enter-duration: 340ms;
    --page-enter-offset: 18px;
  }
}

.page-content.page-enter-active {
  transition: opacity var(--page-enter-duration) ease-out,
    transform var(--page-enter-duration) cubic-bezier(0.2, 0.65, 0.3, 1);
}

.page-content.page-leave-active {
  transition: opacity 120ms ease-in;
}

.page-content.page-enter-from {
  opacity: 0;
  transform: translateY(var(--page-enter-offset));
}

.page-content.page-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .page-content.page-enter-active,
  .page-content.page-leave-active {
    transition: none;
  }

  .page-content.page-enter-from,
  .page-content.page-leave-to {
    opacity: 1;
    transform: none;
  }
}
</style>
