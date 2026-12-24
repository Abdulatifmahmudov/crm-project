import { http } from "./http.js"
import { formatActivity } from "./users.js"

export const getCustomers = async () => {
    const data = await http('/customers')
    const list = data.member ?? data['hydra:member']
    return list.map(c => ({
        ...c,
        workplace: c.company?.name ?? '',
        lastActivity: formatActivity(c.lastActivity)
    }))
}

export const createCustomer = (data) => http('/customers', { method: 'POST', body: data })