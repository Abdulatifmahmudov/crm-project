<script setup>
import { ref } from "vue"

const isCollapsed = ref(localStorage.getItem('sidebarCollapsed') === 'true')

function toggleSidebar() {
  isCollapsed.value = !isCollapsed.value
  localStorage.setItem('sidebarCollapsed', isCollapsed.value)
}
</script>

<template>
  <aside class="navigation-sidebar  users-toolbar" :class="{ collapsed: isCollapsed }">
    <div class=" inside-sidebar">
      <!-- Company name -->
      <div class="company-name">
        {{ isCollapsed ? 'Inc' : 'Kadirov Inc' }}
      </div>
      <!-- User profile -->
      <div class="profile-info">
        <div class="profile-avatar">
          <img src="../../public/images/ameliyaProfile.png" alt="ameliya profile" class="sidebar-profile-pic">
        </div>
        <div class="profile-details">
          <strong>Ameliya</strong>
          <small>ameliya@gmail.com</small>
        </div>
      </div>

      <!-- Navigation link -->
      <nav class="navigation-link">
        <RouterLink to="/users" title="Foydalanuvchilar" v-slot="{isActive}">
          <i class="bi bi-people" :class="{'active-icon': isActive}"></i>
          <span>Foydalanuvchilar</span>
        </RouterLink>

        <RouterLink to="/companies" title="Kompaniyalar" v-slot="{isActive}">
          <i class="bi bi-building" :class="{'active-icon': isActive}"></i>
          <span>Kompaniyalar</span>
        </RouterLink>

        <RouterLink to="/customers" title="Mijozlar" v-slot="{isActive}">
          <i class="bi bi-person" :class="{'active-icon': isActive}"></i>
          <span>Mijozlar</span>
        </RouterLink>
      </nav>

      <div class="side-settings">
        <a href="#" title="Sozlanmalar">
          <i class="bi bi-gear"></i>
          <span>Sozlanmalar</span>
        </a>
      </div>
      <!-- Close / open menu -->
      <div class="close-menu" :title="isCollapsed ? 'Menyuni ochish' : 'Menyuni yopish'" @click="toggleSidebar">
        <i class="bi bi-layout-sidebar"></i>
        <span>Menyuni yopish</span>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.navigation-sidebar {
  height: 100vh;
  width: 260px;
  flex-shrink: 0;
  position: sticky;
  top: 0;
  overflow: hidden;
  transition: width 0.2s;
}
.inside-sidebar {
  box-sizing: border-box;
  height: 100%;
  padding: 17px 0 22px 24px;
  display: flex;
  flex-direction: column;
}

/* closed menu: everything centered */
.navigation-sidebar.collapsed {
  width: 80px;
}
.collapsed .inside-sidebar {
  padding-left: 0;
  align-items: center;
}
.collapsed span,
.collapsed .profile-details {
  display: none;
}

.company-name {
  color: #109CF1;
  font-weight: 600;
  font-size: 22px;
}
.profile-info {
  margin-top: 42px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.sidebar-profile-pic {
  display: block;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}
.profile-details {
  display: flex;
  flex-direction: column;
}
.navigation-link {
  margin-top: 42px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.navigation-link a,
.side-settings a {
  text-decoration: none;
  color: black;
}
.navigation-link span,
.side-settings span,
.close-menu span {
  padding-left: 12px;
}
.active-icon {
  color: #006df4;
}
.side-settings {
  margin-top: 42px;
}
.close-menu {
  margin-top: auto;
  cursor: pointer;
}

.users-toolbar {
  box-shadow: 0 0 10px 2px rgba(0, 0, 0, 0.08);
  margin: 1rem;
}
</style>