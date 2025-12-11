<script setup>
</script>

<template>
  <div>
    <!-- NAVBAR -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <a class="navbar-brand fw-bold" href="#">MyShop</a>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">

          <li class="nav-item">
            <router-link to="/" class="nav-link">Home</router-link>
          </li>

          <li class="nav-item">
            <router-link to="/login" class="nav-link">Login</router-link>
          </li>

          <li class="nav-item">
            <router-link to="/register" class="nav-link">Register</router-link>
          </li>

          <li class="nav-item">
            <router-link to="/forgotpassword" class="nav-link">Forgot Password</router-link>
          </li>

          <li class="nav-item">
            <router-link to="/profile" class="nav-link">Profile</router-link>
          </li>

          <li class="nav-item">
            <router-link to="/categories" class="nav-link">Categories</router-link>
          </li>

          <li class="nav-item">
            <router-link to="/accountmanager" class="nav-link">Account Manager</router-link>
          </li>

        </ul>
      </div>
    </nav>

    <!-- Nội dung trang -->
    <div class="container mt-4">
      <router-view></router-view>
    </div>
  </div>
</template>


<style scoped></style>
