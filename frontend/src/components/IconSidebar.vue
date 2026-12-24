<script setup>

</script>

<template>
  <aside class="icon-sidebar">
    <div class="logo">Inc</div>
    <div class="profile-icon">
      <img src="../../public/images/ameliyaProfile.png" alt="ameliya profile" class="side-profile-pic">
    </div>
    <div class="sidebar-icons">
      <div class="sidebar-icon active">
        <i class="bi bi-people"></i>
      </div>
      <div class="sidebar-icon">
        <i class="bi bi-building"></i>
      </div>
      <div class="sidebar-icon">
        <i class="bi bi-person"></i>
      </div>
      <div class="bottom-sion">
        <i class="BI BI-BOX-ARROW-LEFT"></i>
      </div>
    </div>
  </aside>
</template>

<style scoped>
  .icon-sidebar {
    width: 68px;
    display: flex;
    flex-direction: column;
    align-items: center;
    border: 2px solid red;
  }
  .side-profile-pic{
    width:  50px;
    height: 40px;
    border-radius: 50%;
  }
</style>