<script setup>
import { ref, onMounted } from "vue"
import Datatable from "../components/Datatable.vue"
import SearchBar from "../components/SearchBar.vue"
import AddUserModal from "../components/AddUserModal.vue"
import EditModal from "../components/EditModal.vue"
import { closeAddUser, isAddUserOpen } from "../composables/useAddUser.js"
import { useRowActions } from "../composables/useRowActions.js"
import { companyNames, loadCompanies } from "../composables/companies.js"
import { getUsers, createUser } from "../api/users.js"

const users = ref([])
const error = ref('')
const selectedCompany = ref('hammasi')
const searchFilters = ref({ user: '', email: '', password: '', activity: '' })

const searchFields = [
  { key: 'user', placeholder: 'Foydalanuvchi qidirish' },
  { key: 'email', placeholder: 'Email qidirish' },
  { key: 'password', placeholder: 'Parol qidirish' },
  { key: 'activity', placeholder: "So'ngi faollikni qidirish" }
]

const columns = [
  { key: 'name', label: 'Foydalanuvchilar', searchKey: 'user' },
  { key: 'email', label: 'Email', searchKey: 'email' },
  { key: 'password', label: 'Parol', searchKey: 'password' },
  { key: 'lastActivity', label: "So'ngi faollik", searchKey: 'activity' }
]

async function loadUsers() {
  users.value = await getUsers()
}

const { editing, saveEdit, removeRow } = useRowActions(loadUsers, error)

async function addUser(data) {
  error.value = ''
  try {
    await createUser(data)
    await loadUsers()
  } catch (e) {
    error.value = e.message
  }
  closeAddUser()
}

onMounted(() => Promise.all([loadUsers(), loadCompanies()]).catch(e => error.value = e.message))
</script>

<template>
  <div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>
    <SearchBar
        :fields="searchFields"
        v-model="searchFilters"
        v-model:company="selectedCompany"
        :show-company-filter="true"
        :companies="companyNames"
    />
    <Datatable
        :rows="users"
        :columns="columns"
        :search-filters="searchFilters"
        :selected-company="selectedCompany"
        @edit="editing = $event"
        @delete="removeRow"
    />
    <AddUserModal v-if="isAddUserOpen" @save="addUser" @close="closeAddUser" />
    <EditModal v-if="editing" :row="editing" @save="saveEdit" @close="editing = null" />
  </div>
</template>