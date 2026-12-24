<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
import { login } from "../api/auth.js"

const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await login(email.value, password.value)
    router.push('/users')
  } catch (e) {
    error.value = e.message.includes('401')
        ? "Email yoki parol noto'g'ri"
        : e.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="d-flex justify-content-center align-items-center vh-100 bg-light">
    <form class="card border-0 shadow-sm p-4 login-card" @submit.prevent="submit">
      <h4 class="text-center mb-4">Kadirov Inc</h4>
      <div v-if="error" class="alert alert-danger">{{ error }}</div>

      <label class="form-label">Email</label>
      <input v-model.trim="email" type="email" class="form-control mb-3" required>

      <label class="form-label">Parol</label>
      <input v-model="password" type="password" class="form-control mb-4" required>

      <div class="alert alert-info small mb-3">
        <div>Email: <strong>crmtest2@gmail.com</strong></div>
        <div>Parol: <strong>123456</strong></div>
      </div>

      <button type="submit" class="btn btn-primary" :disabled="loading">
        {{ loading ? 'Kirilmoqda...' : 'Kirish' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.login-card {
  width: 100%;
  max-width: 360px;
}
</style>