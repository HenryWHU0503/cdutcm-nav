<template>
  <div class="layout-container">
    <SideBar />
    <div class="main-content">
      <TopNav />
      <IntroNav />
      <RouterView v-slot="{ Component, route }">
        <Transition
          :css="false"
          mode="out-in"
          @enter="enterPage"
          @leave="leavePage"
          @enter-cancelled="cancelPageAnimation"
          @leave-cancelled="cancelPageAnimation"
        >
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

const pageAnimations = new WeakMap<Element, Animation>()

function cancelPageAnimation(element: Element) {
  pageAnimations.get(element)?.cancel()
  pageAnimations.delete(element)
}

function animatePage(
  element: Element,
  keyframes: Keyframe[],
  duration: number,
  easing: string,
  done: () => void,
) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !element.animate) {
    done()
    return
  }

  cancelPageAnimation(element)
  const animation = element.animate(keyframes, { duration, easing, fill: 'both' })
  pageAnimations.set(element, animation)
  animation.onfinish = () => {
    if (pageAnimations.get(element) !== animation) return
    pageAnimations.delete(element)
    done()
    animation.cancel()
  }
}

function enterPage(element: Element, done: () => void) {
  const desktop = window.matchMedia('(min-width: 768px)').matches
  animatePage(
    element,
    [
      { opacity: 0, transform: `translateY(${desktop ? 18 : 8}px)` },
      { opacity: 1, transform: 'translateY(0)' },
    ],
    desktop ? 340 : 240,
    'cubic-bezier(0.2, 0.65, 0.3, 1)',
    done,
  )
}

function leavePage(element: Element, done: () => void) {
  animatePage(element, [{ opacity: 1 }, { opacity: 0 }], 120, 'ease-in', done)
}
</script>
