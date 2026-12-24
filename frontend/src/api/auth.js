import { http } from "./http.js"

export async function login(email, password) {
    localStorage.removeItem('token')
    const { token } = await http('/login', {
        method: 'POST',
        type: 'application/json',
        body: { email, password }
    })
    localStorage.setItem('token', token)
}