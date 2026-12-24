import DashboardLayout from "../layouts/DashboardLayout.vue";
import LoginPage from "../pages/LoginPage.vue";
import UsersPage from "../pages/UsersPage.vue";
import CompaniesPage from "../pages/CompaniesPage.vue";
import {createRouter, createWebHistory} from "vue-router";
import CustomersPage from "../pages/CustomersPage.vue";
import { closeAddUser } from "../composables/useAddUser.js";

const routes = [
    {
        path: '/login',
        name: 'Login',
        component: LoginPage
    },
    {
        path: '/',
        component: DashboardLayout,
        children: [
            {
                path: '',
                redirect: '/users'
            },
            {
                path: 'users',
                name: 'Users',
                component: UsersPage,
                meta: {
                    addButtonText: "Foydalanuvchi qo'shish"
                }
            },
            {
                path: 'companies',
                name: 'Companies',
                component: CompaniesPage,
                meta: {
                    addButtonText: "Kompaniya qo'shish"
                }
            },
            {
                path: 'customers',
                name: 'Customers',
                component: CustomersPage,
                meta: {
                    addButtonText: "Mijoz qo'shish"
                }
            }
        ]
    }
]
const router = createRouter({
    history: createWebHistory(),
    routes
})
router.beforeEach((to) => {
    const token = localStorage.getItem('token')

    if (to.path !== '/login' && !token) return '/login'
    if (to.path === '/login' && token) return '/users'
})

router.afterEach(() => {
    closeAddUser()
})

export default router