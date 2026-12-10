<template>
  <nav class="between top-nav">
    <h2><img src="../CDUTCM_LOGO.svg" alt="cdutcm-logo" class="logo">  工具导航</h2>
    <div class="between" id="timer">
      <p>{{ timerText }}</p>
      <p>{{ timerProgress }}</p>
      <div class="progress" :style="{ width: progressWidth + '%' }"></div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const timerText = ref('')
const timerProgress = ref('')
const progressWidth = ref(0)
const timerTitle = ref('')
let timerStart = new Date(0)
let timerEnd = new Date(0)
let intervalId: ReturnType<typeof setInterval> | null = null

function tryPeriod(nextTitle: string, nextStartStr: string, nextEndStr: string) {
  const nextStart = new Date(`20${nextStartStr}+08:00`)
  const nextEnd = new Date(`20${nextEndStr}+08:00`)
  const now = new Date()
  if (now > timerEnd && now <= nextEnd) {
    timerTitle.value = nextTitle
    timerStart = nextStart
    timerEnd = nextEnd
  }
}

function updateTimer() {
  const now = new Date()
  if (now > timerEnd) {
    timerEnd = new Date(0)
    timerStart = new Date(0)
    const list = ($: (t: string, s: string, e: string) => void) => {
      $('', '26-08-31 00:00', '27-01-14 00:00')
      $('考试', '27-01-04 00:00', '27-01-20 00:00')
      $('寒假', '27-01-14 00:00', '27-02-25 00:00')
      $('', '26-03-02 00:00', '26-07-13 00:00')
      $('考试', '26-07-06 00:00', '26-07-13 00:00')
      $('暑假', '26-07-13 00:00', '26-08-31 00:00')
    }
    list(tryPeriod)
  }

  const all = Math.ceil((timerEnd.getTime() - timerStart.getTime()) / 86400000)
  if (!all) {
    timerText.value = '计时器未配置'
    timerProgress.value = ''
    progressWidth.value = 0
    return
  }

  const passed = Math.ceil((now.getTime() - timerStart.getTime()) / 86400000)
  // 将北京时间的日历日期映射到 UTC，避免受访问设备时区影响。
  const chinaOffsetMs = 8 * 60 * 60 * 1000
  const dayMs = 24 * 60 * 60 * 1000
  const chinaStart = new Date(timerStart.getTime() + chinaOffsetMs)
  const chinaNow = new Date(now.getTime() + chinaOffsetMs)
  const dayDiff = Math.floor(chinaNow.getTime() / dayMs) - Math.floor(chinaStart.getTime() / dayMs)
  const daysSinceMonday = (chinaStart.getUTCDay() + 6) % 7
  const week = Math.floor((dayDiff + daysSinceMonday) / 7) + 1
  const progress = ((now.getTime() - timerStart.getTime()) / (timerEnd.getTime() - timerStart.getTime())) * 100

  timerText.value = `${chinaNow.getUTCMonth() + 1}.${chinaNow.getUTCDate()} ${timerTitle.value}第${week}周 (周一为起始)`
  timerProgress.value = `第${passed}/${all}天 ${progress.toFixed(0)}%`
  progressWidth.value = progress
}

onMounted(() => {
  updateTimer()
  intervalId = setInterval(updateTimer, 1000)
})

onUnmounted(() => {
  if (intervalId) clearInterval(intervalId)
})
</script>

<style scoped>
#timer {
  position: relative;
  gap: 2rem;
  color: var(--ac1);
}

@media (min-width: 768px) {
  .top-nav {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    column-gap: clamp(0.75rem, 2vw, 2rem);
  }

  .top-nav > h2 {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    min-width: 0;
    font-size: clamp(1rem, 1.7vw, 1.5rem);
    white-space: nowrap;
  }

  .top-nav > h2 .logo {
    flex: 0 1 auto;
    width: clamp(8rem, 18vw, 20rem);
    min-width: 0;
    max-width: 100%;
    height: auto;
  }

  #timer {
    justify-self: end;
    flex-wrap: nowrap;
    gap: clamp(0.5rem, 1.5vw, 1.6rem);
    font-size: clamp(0.8rem, 1.2vw, 1rem);
    white-space: nowrap;
  }
}

#timer > .progress {
  position: absolute;
  bottom: 0;
  margin: 0;
  background: linear-gradient(to right, var(--ac3), var(--ac2));
  height: .2rem;
}

#timer > .progress::after {
  position: absolute;
  right: 0;
  animation: twinkle 1s alternate infinite;
  width: .2rem;
  height: 100%;
  content: '';
}

@keyframes twinkle {
  0% {
    box-shadow: 0 0 .5rem var(--ac1);
    background: var(--ac3);
  }
  100% {
    box-shadow: 0 0 .2rem var(--ac1);
    background: var(--ac1);
  }
}
</style>
