import { http } from "./http.js"
import { formatActivity } from "./users.js"

export const getCompanies = async () => {
    const data = await http('/companies')
    const companies = data.member ?? data['hydra:member']
    return companies.map(c => ({ ...c, lastActivity: formatActivity(c.lastActivity) }))
}

export const createCompany = (data) => http('/companies', { method: 'POST', body: data })