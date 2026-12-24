export async function http(path, { method = 'GET', body, type = 'application/ld+json' } = {}) {
    const token = localStorage.getItem('token')
    const res = await fetch(`/api${path}`, {
        method,
        headers: {
            Accept: type === 'application/merge-patch+json' ? 'application/ld+json' : type,
            'Content-Type': type,
            ...(token && { Authorization: `Bearer ${token}` })
        },
        body: body && JSON.stringify(body)
    })
    if (res.status === 401 && token) {   // token expired (after 1 hour)
        localStorage.removeItem('token')
        window.location.href = '/login'
    }
    if (!res.ok) throw new Error(`Xatolik yuz berdi (${res.status})`)
    return res.status === 204 ? null : res.json()
}