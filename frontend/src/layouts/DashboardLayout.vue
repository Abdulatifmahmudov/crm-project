<script setup>
import NavigationSidebar from "../components/NavigationSidebar.vue"
import TopHeader from "../components/TopHeader.vue"
</script>

<template>
  <div class="d-flex vh-100 overflow-hidden">
    <NavigationSidebar />

    <main class="main-content flex-grow-1 px-3 pb-3">
      <TopHeader />
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.main-content {
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;
}
</style>