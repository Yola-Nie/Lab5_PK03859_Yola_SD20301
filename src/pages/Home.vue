<script setup>
import { ref } from 'vue';
const user=({
    user:''
})
</script>
<template>
  <div class="container mt-5" style="max-width: 600px;">
    <div class="card shadow p-4 text-center">
      <h2 class="mb-3">👋 Xin chào, <span class="text-primary">{{ user.user }}</span></h2>
      <p class="text-muted">Chào mừng bạn đã quay lại trang chủ!</p>

      <hr />

      <p>🚀 Đây là trang Home của hệ thống.</p>
      <p>Hãy chọn 1 chức năng ở menu phía trên để tiếp tục.</p>
    </div>
  </div>
</template>
