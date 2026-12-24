<script setup>
import { reactive } from "vue"

const emit = defineEmits(["save", "close"])
const form = reactive({ name: "", email: "", password: "" })
defineProps({
  title: { type: String, default: "Foydalanuvchi qo'shish" }
})

</script>

<template>
  <div class="modal d-block" tabindex="-1" @click.self="emit('close')">
    <div class="modal-dialog modal-dialog-centered">
      <form class="modal-content" @submit.prevent="emit('save', { ...form })">
        <div class="modal-header">
          <h5 class="modal-title">Foydalanuvchi qo'shish</h5>
          <button type="button" class="btn-close" @click="emit('close')"></button>
        </div>

        <div class="modal-body">
          <label class="form-label">Ism</label>
          <input v-model.trim="form.name" class="form-control mb-3" required>

          <label class="form-label">Email</label>
          <input v-model.trim="form.email" type="email" class="form-control mb-3" required>

          <label class="form-label">Parol</label>
          <input v-model="form.password" type="password" class="form-control" minlength="4" required>
        </div>

        <div class="modal-footer">
          <button type="submit" class="btn btn-primary">Qo'shish</button>
        </div>
      </form>
    </div>
  </div>
  <div class="modal-backdrop show"></div>
</template>