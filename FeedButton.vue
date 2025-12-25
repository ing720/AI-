<template>
  <button
    ref="feedBtn"
    class="feed-btn-optimized"
    @click="handleFeed"
    :disabled="isFeeding"
  >
    <Transition
      name="heart"
      @enter="onHeartEnter"
      @leave="onHeartLeave"
    >
      <div 
        v-if="showHearts"
        class="heart-particles"
      >
        <div 
          v-for="i in 6" 
          :key="i"
          class="heart"
          :style="{ '--delay': `${i * 0.1}s` }"
        >
          ❤️
        </div>
      </div>
    </Transition>
    
    <span class="btn-content">
      <i class="fas fa-bone"></i>
      {{ isFeeding ? '喂食中...' : '喂食' }}
    </span>
  </button>
</template>

<script setup>
import { ref } from 'vue'
import { gsap } from 'gsap'

const emit = defineEmits(['feed'])

const feedBtn = ref(null)
const isFeeding = ref(false)
const showHearts = ref(false)

// CSS变量控制颜色
const heartColors = [
  '#F97316', '#F59E0B', '#FB923C', '#EA580C', '#DC2626', '#FED7AA'
]

// 爱心粒子动画
const onHeartEnter = (el) => {
  const hearts = el.querySelectorAll('.heart')
  
  gsap.fromTo(hearts, {
    scale: 0,
    opacity: 0,
    y: 0
  }, {
    scale: 1,
    opacity: 1,
    y: -100,
    x: (i) => (Math.random() - 0.5) * 60,
    rotation: (i) => Math.random() * 360 - 180,
    duration: 2,
    ease: 'power2.out',
    stagger: 0.1,
    onUpdate: function() {
      // 使用CSS变量动态颜色
      hearts.forEach((heart, i) => {
        heart.style.color = heartColors[i % heartColors.length]
      })
    }
  })
}

const onHeartLeave = (el) => {
  gsap.to(el, {
    opacity: 0,
    duration: 0.3
  })
}

// 喂食处理
const handleFeed = () => {
  if (isFeeding.value) return
  
  isFeeding.value = true
  showHearts.value = true
  
  // 按钮动画
  gsap.to(feedBtn.value, {
    scale: 0.95,
    duration: 0.1,
    yoyo: true,
    repeat: 1,
    ease: 'power2.inOut'
  })
  
  // 触发事件
  emit('feed')
  
  // 重置状态
  setTimeout(() => {
    isFeeding.value = false
    showHearts.value = false
  }, 2000)
}

// requestAnimationFrame降级
let rafId = null
const createParticlesRAF = () => {
  if (rafId) return
  
  rafId = requestAnimationFrame(() => {
    // 低性能设备简化效果
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const hearts = document.querySelectorAll('.heart')
      hearts.forEach((heart, i) => {
        heart.style.transform = `translateY(-100px) translateX(${(Math.random() - 0.5) * 60}px)`
        heart.style.opacity = '1'
        heart.style.color = heartColors[i % heartColors.length]
      })
    }
    rafId = null
  })
}

// 性能检测
const isLowEndDevice = () => {
  return navigator.hardwareConcurrency <= 2 || 
         navigator.deviceMemory <= 2 ||
         /Android [1-4]/.test(navigator.userAgent)
}
</script>

<style scoped>
/* CSS变量控制颜色 */
:root {
  --heart-1: #F97316;
  --heart-2: #F59E0B;
  --heart-3: #FB923C;
  --heart-4: #EA580C;
  --heart-5: #DC2626;
  --heart-6: #FED7AA;
}

.feed-btn-optimized {
  background: var(--primary-gradient);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 0.5rem;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform: translateZ(0);
  backface-visibility: hidden;
  font-weight: 600;
  font-size: 1rem;
  min-width: 120px;
}

.feed-btn-optimized:hover:not(:disabled) {
  transform: translateY(-2px) scale(1.05) translateZ(0);
  box-shadow: 0 10px 20px rgba(249, 115, 22, 0.3);
}

.feed-btn-optimized:active:not(:disabled) {
  transform: translateY(-1px) scale(1.02) translateZ(0);
}

.feed-btn-optimized:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: scale(1) translateZ(0);
}

.btn-content {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  z-index: 2;
}

/* 爱心粒子 */
.heart-particles {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  pointer-events: none;
  z-index: 10;
}

.heart {
  position: absolute;
  font-size: 1.2rem;
  animation: floatUp 2s ease-out forwards;
  --delay: 0s;
  animation-delay: var(--delay);
  will-change: transform, opacity;
  color: var(--heart-1);
}

@keyframes floatUp {
  0% {
    transform: translateY(0) scale(0) rotate(0deg);
    opacity: 0;
  }
  20% {
    opacity: 1;
    transform: translateY(-20px) scale(1) rotate(10deg);
  }
  100% {
    transform: translateY(-100px) translateX(var(--x-drift, 0px)) scale(0.5) rotate(360deg);
    opacity: 0;
  }
}

/* 过渡动画 */
.heart-enter-active,
.heart-leave-active {
  transition: all 0.3s ease;
}

.heart-enter-from {
  opacity: 0;
  transform: scale(0.5);
}

.heart-leave-to {
  opacity: 0;
  transform: scale(0.8);
}

/* 性能优化 */
@media (prefers-reduced-motion: reduce) {
  .heart {
    animation: none;
    transition: transform 1s ease-out;
  }
  
  .feed-btn-optimized {
    transition: none;
  }
}

/* 移动端优化 */
@media (max-width: 768px) {
  .heart {
    font-size: 1rem;
  }
  
  .feed-btn-optimized {
    padding: 0.75rem 1.5rem;
    font-size: 0.9rem;
  }
}

/* 硬件加速 */
.feed-btn-optimized,
.heart {
  transform: translateZ(0);
  backface-visibility: hidden;
  perspective: 1000px;
}
</style>