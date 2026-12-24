<script setup>
import { onMounted, ref } from "vue"
import SearchBar from "../components/SearchBar.vue"
import Datatable from "../components/Datatable.vue"
import AddCustomerModal from "../components/AddCustomerModal.vue"
import EditModal from "../components/EditModal.vue"
import { closeAddUser, isAddUserOpen } from "../composables/useAddUser.js"
import { useRowActions } from "../composables/useRowActions.js"
import { companyNames, loadCompanies } from "../composables/companies.js"
import { getCustomers, createCustomer } from "../api/customers.js"

const customers = ref([])
const error = ref('')
const selectedCompany = ref('hammasi')
const searchFilters = ref({ customer: '', email: '', workplace: '', activity: '' })

const searchFields = [
  { key: 'customer', placeholder: 'Mijoz qidirish' },
  { key: 'email', placeholder: 'Email qidirish' },
  { key: 'workplace', placeholder: 'Ishlash joyini qidirish' },
  { key: 'activity', placeholder: "So'ngi faollikni qidirish" }
]

const columns = [
  { key: 'name', label: 'Mijoz nomi', searchKey: 'customer' },
  { key: 'email', label: 'Email', searchKey: 'email' },
  { key: 'workplace', label: 'Ishlash joyi', searchKey: 'workplace' },
  { key: 'lastActivity', label: "So'ngi faollik", searchKey: 'activity' }
]

async function loadCustomers() {
  customers.value = await getCustomers()
}

const { editing, saveEdit, removeRow } = useRowActions(loadCustomers, error)

async function addCustomer(data) {
  error.value = ''
  try {
    await createCustomer(data)
    await loadCustomers()
  } catch (e) {
    error.value = e.message
  }
  closeAddUser()
}

onMounted(() => Promise.all([loadCustomers(), loadCompanies()]).catch(e => error.value = e.message))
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
        :rows="customers"
        :columns="columns"
        :search-filters="searchFilters"
        :selected-company="selectedCompany"
        company-key="workplace"
        @edit="editing = $event"
        @delete="removeRow"
    />
    <AddCustomerModal v-if="isAddUserOpen" @save="addCustomer" @close="closeAddUser" />
    <EditModal v-if="editing" :row="editing" @save="saveEdit" @close="editing = null" />
  </div>
</template>