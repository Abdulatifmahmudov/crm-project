import { ref, computed } from "vue"
import { getCompanies } from "../api/companies.js"

export const companies = ref([])
export const companyNames = computed(() => companies.value.map(c => c.name))

export async function loadCompanies() {
    companies.value = await getCompanies()
}