import { http } from "./http.js"


 export function formatActivity(value) {
    if (!value) return ''
    const minutes = Math.floor((Date.now() - new Date(value)) / 60000)
    if (minutes < 1) return 'hozirgina'
    if (minutes < 60) return `${minutes} minut oldin`
    return new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
export const getUsers = async () => {
    const data = await http('/users')
    const users = data.member ?? data['hydra:member']
    return users.map(u => ({
        ...u,
        lastActivity: formatActivity(u.lastActivity) || '—'
    }))
}

export const createUser = (data) => http('/users', { method: 'POST', body: data })