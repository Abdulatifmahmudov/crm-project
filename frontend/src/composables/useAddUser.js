import { ref } from "vue"

export const isAddUserOpen = ref(false)
export const openAddUser = () => (isAddUserOpen.value = true)
export const closeAddUser = () => (isAddUserOpen.value = false)