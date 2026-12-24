<script setup>

import {computed, ref} from "vue";
import SearchBar from "./SearchBar.vue";

const emit = defineEmits(['edit', 'delete'])

const props = defineProps({
  rows: {
    type: Array,
    required: true
  },
  columns: {
    type: Array,
    required:true
  },
  searchFilters: {
    type: Object,
    default: () => ({})
  },
  selectedCompany: {
    type: String,
    default: 'hammasi'
  },
  companyKey: {
    type: String,
    default: 'workplace'
  }
})

const filteredRows = computed(() => {
  return props.rows.filter(row => {

    // Search filters
    const matchesSearch = props.columns.every(column => {
      if (!column.searchKey) return true

      const searchValue = props.searchFilters[column.searchKey] || ''

      const rowValue = String(row[column.key] ?? '')

      return rowValue.toLowerCase().includes(
          searchValue.toLowerCase()
      )
    })

    // Company filter
    const matchesCompany =
        props.selectedCompany === 'hammasi' ||
        String(row[props.companyKey] ?? '').toLowerCase() ===
        props.selectedCompany.toLowerCase()

    return matchesSearch && matchesCompany
  })
})
</script>

<template>
  <div class="table-responsive p-2">
    <table class="table users-data-table users-data-table ">

      <thead>
      <tr>
        <th v-for="column in columns" :key="column.key">{{column.label}}</th>
      </tr>
      </thead>

      <tbody >
      <tr v-for="row in filteredRows" :key="row.id" class="user-row">
        <td v-for="column in columns" :key="column.key" >
          <div v-if="column.avatarKey" class="user-cell">
            <img
                v-if="row[column.avatarKey]"
                :src="row[column.avatarKey]"
                :alt="row[column.key]"
                class="user-avatar"
            >
            <span>{{ row[column.key] }}</span>
          </div>
          <span v-else>
              {{ row[column.key] }}
            </span>
        </td>

        <td class="text-end text-nowrap px-3">
          <button type="button" class="btn btn-sm btn-outline-primary me-2" @click="emit('edit', row)">
            <i class="bi bi-pencil"></i>
          </button>
          <button type="button" class="btn btn-sm btn-outline-danger" @click="emit('delete', row)">
            <i class="bi bi-trash"></i>
          </button>
        </td>

      </tr>

      <tr v-if="filteredRows.length === 0">
        <td colspan="4" class="empty-message">
          Ma'lumotlar mavjud emas
        </td>
      </tr>
      </tbody>

    </table>
  </div>
</template>
<style scoped>
.users-data-table {
  padding-left: 30px;
  padding-top: 15px;
  border-collapse: separate;
  border-spacing: 0;
  box-shadow: 0 0 10px 2px rgba(0, 0, 0, 0.08);
}
.user-avatar{
  width: 24px;
  border-radius: 50%;
}
.user-cell {
  display: flex;
  gap:12px;
}
.users-table {
  width: 100%;
  background-color: #ffffff;
}

.user-row td {
  padding: 20px 0px;
}
</style>