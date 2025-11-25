<template>
  <div>
    <div v-if="showAnimation" class="logo-animation">
      <img src="/logo.png" class="pulse rounded-full" />
      <h1 class="text-3xl font-bold text-green-600">
        Bienvenue 👋
      </h1>
    </div>

    <router-view v-else />
  </div>
</template>

<script>
export default {
  data() {
    return {
      showAnimation: true
    };
  },
  mounted() {
    // Animation visible pendant 1.2 seconde
    setTimeout(() => {
      this.showAnimation = false;
    }, 1200);
  }
};
</script>

<style>
.logo-animation {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #ffffff;
  /* couleur fond */
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

/* Animation "pulse" */
.pulse {
  width: 120px;
  animation: pulse 1.2s ease-out forwards;
}

@keyframes pulse {
  0% {
    transform: scale(0.7);
    opacity: 0;
  }

  50% {
    transform: scale(1.05);
    opacity: 1;
  }

  100% {
    transform: scale(1);
    opacity: 0;
  }
}
</style>
