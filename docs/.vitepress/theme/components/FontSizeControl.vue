<script setup>
import { ref, watch, onMounted } from 'vue'

const isClient = typeof window !== 'undefined'

let currentFontSize = ref('16')

if (isClient) {
  const savedFontSize = localStorage.getItem('speak-font-size')
  currentFontSize.value = savedFontSize || '16'
}

watch(currentFontSize, (newValue) => {
  if (isClient) {
    localStorage.setItem('speak-font-size', newValue)
    document.body.setAttribute('data-font-size', newValue)
  }
})

function decrease() {
  const current = parseInt(currentFontSize.value)
  if (current > 12) {
    currentFontSize.value = (current - 1).toString()
  }
}

function increase() {
  const current = parseInt(currentFontSize.value)
  if (current < 24) {
    currentFontSize.value = (current + 1).toString()
  }
}
</script>

<template>
<div class="font-size-control">
  <button class="font-size-btn decrease" @click="decrease" title="字体变小">-</button>
  <span class="font-size-value">{{ currentFontSize }}</span>
  <button class="font-size-btn increase" @click="increase" title="字体变大">+</button>
</div>
</template>

<style scoped>
.font-size-control {
  display: flex;
  align-items: center;
  gap: 4px;
  font-family: var(--vp-font-family);
  margin-left: 10px;
}

.font-size-btn {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  transition: all 0.2s;
  user-select: none;
}

.font-size-btn:hover {
  background: var(--vp-c-brand-1);
  color: white;
  border-color: var(--vp-c-brand-1);
}

.font-size-btn:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.font-size-value {
  min-width: 24px;
  text-align: center;
  font-weight: 500;
  color: var(--vp-c-text-2);
}

@media (max-width: 640px) {
  .font-size-control { display: none; }
}
</style>
