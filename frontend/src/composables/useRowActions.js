import { ref } from "vue"
import { http } from "../api/http.js"

const path = (row) => row['@id'].replace(/^\/api/, '')

export function useRowActions(reload, error) {
    const editing = ref(null)

    async function run(action) {
        error.value = ''
        try {
            await action()
            await reload()
        } catch (e) {
            error.value = e.message
        }
    }

    async function saveEdit(data) {
        const row = editing.value
        await run(() => http(path(row), { method: 'PATCH', body: data, type: 'application/merge-patch+json' }))
        editing.value = null
    }

    function removeRow(row) {
        if (confirm(`${row.name} o'chirilsinmi?`)) {
            run(() => http(path(row), { method: 'DELETE' }))
        }
    }

    return { editing, saveEdit, removeRow }
}