<script setup>
  import {useRoute} from "vue-router";
  import {openAddUser} from "../composables/useAddUser.js";

  defineProps({
    title: {
      type: String,
      default: 'Dashboard'
    }
  })
  const route = useRoute()
</script>

<template>
  <div class="bg-white py-2 px-4 d-flex justify-content-end align-items-center users-toolbar mt-3">
    <button type="button" class="btn btn-primary add-btn-user" @click="openAddUser" >
      {{ route.meta.addButtonText }}
    </button>
  </div>
</template>

<style scoped>
.add-btn-user {
  background-color: #109CF1;
  border-radius: 4px;
  border: none;
}
.users-data-table {
  padding-left: 30px;
  padding-top: 15px;
  border-collapse: separate;
  border-spacing: 0;
  box-shadow: 0 0 10px 2px rgba(0, 0, 0, 0.08);
}
.users-toolbar {
  box-shadow: 0 0 10px 2px rgba(0, 0, 0, 0.08);
}
</style>