<script setup>
import { onMounted, ref } from "vue"
import SearchBar from "../components/SearchBar.vue"
import Datatable from "../components/Datatable.vue"
import AddUserModal from "../components/AddUserModal.vue"
import EditModal from "../components/EditModal.vue"
import { closeAddUser, isAddUserOpen } from "../composables/useAddUser.js"
import { useRowActions } from "../composables/useRowActions.js"
import { companies, companyNames, loadCompanies } from "../composables/companies.js"
import { createCompany } from "../api/companies.js"

const error = ref('')
const selectedCompany = ref('hammasi')
const searchFilters = ref({ company: '', email: '', password: '', activity: '' })

const searchFields = [
  { key: 'company', placeholder: 'Kompaniya qidirish' },
  { key: 'email', placeholder: 'Email qidirish' },
  { key: 'password', placeholder: 'Parol qidirish' },
  { key: 'activity', placeholder: "So'ngi faollikni qidirish" }
]

const columns = [
  { key: 'name', label: 'Kompaniya nomi', searchKey: 'company' },
  { key: 'email', label: 'Email', searchKey: 'email' },
  { key: 'password', label: 'Parol', searchKey: 'password' },
  { key: 'lastActivity', label: "So'ngi faollik", searchKey: 'activity' }
]

const { editing, saveEdit, removeRow } = useRowActions(loadCompanies, error)

async function addCompany(data) {
  error.value = ''
  try {
    await createCompany(data)
    await loadCompanies()
  } catch (e) {
    error.value = e.message
  }
  closeAddUser()
}

onMounted(() => loadCompanies().catch(e => error.value = e.message))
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
        :rows="companies"
        :columns="columns"
        :search-filters="searchFilters"
        :selected-company="selectedCompany"
        company-key="name"
        @edit="editing = $event"
        @delete="removeRow"
    />
    <AddUserModal
        v-if="isAddUserOpen"
        title="Kompaniya qo'shish"
        @save="addCompany"
        @close="closeAddUser"
    />
    <EditModal v-if="editing" :row="editing" @save="saveEdit" @close="editing = null" />
  </div>
</template>