<template>
  <Transition
    appear
    @enter="onEnter"
    @leave="onLeave"
  >
    <div 
      ref="cardRef"
      class="pet-card-optimized"
      :class="{ 'in-view': isInView }"
      @click="handleClick"
    >
      <img 
        :src="pet.image" 
        :alt="pet.name" 
        class="pet-image"
        loading="lazy"
        aspect-ratio="4/3"
        @load="onImageLoad"
      />
      <div class="pet-info">
        <h3 class="pet-name">{{ pet.name }}</h3>
        <p class="pet-breed">{{ pet.breed }}</p>
        <p class="pet-description">{{ pet.description }}</p>
        <div class="pet-traits">
          <span 
            v-for="trait in pet.traits" 
            :key="trait"
            class="trait-tag"
          >
            {{ trait }}
          </span>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { useIntersectionObserver } from '@vueuse/core'

const props = defineProps({
  pet: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['select'])

const cardRef = ref(null)
const isInView = ref(false)

// GSAP动画进入视野
const onEnter = (el) => {
  gsap.fromTo(el, 
    { 
      opacity: 0, 
      y: 20 
    },
    { 
      opacity: 1, 
      y: 0,
      duration: 0.5,
      ease: 'power2.out',
      force3D: true
    }
  )
}

const onLeave = (el) => {
  gsap.to(el, {
    opacity: 0,
    y: -20,
    duration: 0.3,
    ease: 'power2.in'
  })
}

// 视野检测
const { stop } = useIntersectionObserver(
  cardRef,
  ([{ isIntersecting }]) => {
    if (isIntersecting) {
      isInView.value = true
    }
  },
  { threshold: 0.1 }
)

// 图片加载完成
const onImageLoad = () => {
  if (cardRef.value) {
    gsap.to(cardRef.value, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    })
  }
}

// 点击处理
const handleClick = () => {
  gsap.to(cardRef.value, {
    scale: 0.98,
    duration: 0.1,
    yoyo: true,
    repeat: 1,
    ease: 'power2.inOut',
    onComplete: () => {
      emit('select', props.pet)
    }
  })
}

// 60fps降级方案
let rafId = null
const optimizedAnimation = () => {
  if (rafId) return
  
  rafId = requestAnimationFrame(() => {
    // 低端设备简化动画
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(cardRef.value, { 
        opacity: isInView.value ? 1 : 0,
        y: isInView.value ? 0 : 20 
      })
    }
    rafId = null
  })
}

onMounted(() => {
  // 检测设备性能
  const isLowEnd = navigator.hardwareConcurrency <= 2 || 
                  navigator.deviceMemory <= 2
  
  if (isLowEnd) {
    optimizedAnimation()
  }
})

onUnmounted(() => {
  stop()
  if (rafId) {
    cancelAnimationFrame(rafId)
  }
})
</script>

<style scoped>
.pet-card-optimized {
  background: var(--card-background);
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  border: 1px solid rgba(249, 115, 22, 0.1);
  backdrop-filter: blur(10px);
  aspect-ratio: 4/3;
  transform: translateZ(0);
  will-change: transform;
}

.pet-card-optimized:hover {
  transform: translateY(-8px) scale(1.02) translateZ(0);
  box-shadow: 0 20px 25px rgba(0, 0, 0, 0.15);
  border-color: rgba(249, 115, 22, 0.3);
}

.pet-card-optimized.in-view {
  animation: cardSlideUp 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

@keyframes cardSlideUp {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.pet-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.pet-card-optimized:hover .pet-image {
  transform: scale(1.1);
}

/* 硬件加速优化 */
.pet-card-optimized {
  transform: translateZ(0);
  backface-visibility: hidden;
  perspective: 1000px;
}

/* 减少重绘 */
.pet-traits {
  will-change: auto;
}

.trait-tag {
  background: var(--primary-gradient);
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 1rem;
  font-size: 0.8rem;
  font-weight: 500;
  transition: transform 0.3s ease;
  will-change: transform;
}

.trait-tag:hover {
  transform: translateY(-2px);
}

/* 移动端优化 */
@media (max-width: 768px) {
  .pet-card-optimized {
    transition: none;
  }
  
  .pet-card-optimized:hover {
    transform: translateY(-4px) scale(1.01);
  }
}
</style>