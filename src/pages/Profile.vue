<script setup>
import axios from 'axios';
import { ref, onMounted } from 'vue';
const currentUser=ref(null)
const password=ref('')
onMounted(async()=>{
    const userData=localStorage.getItem('user');
    if(userData){
        currentUser.value=JSON.parse(userData)
    }
})
const saveProfile=async()=>{
    if(!currentUser.value?.id){
        alert("không tìm thấy id")
        return;
    }
    const response= await axios.patch(`http://localhost:3000/users/${currentUser.value.id}`, { password: password.value });
    if(response.data){
        alert("Cập nhật mật khẩu thành công")
    }
    else{
        alert("Cập nhật không thành công")
    }
}
</script>
<template>
  <div class="container mt-5" style="max-width: 450px;">
    <div class="card shadow p-4">
      <h3 class="text-center mb-3">👤 Thông tin cá nhân</h3>

      <div class="mb-3 text-center">
        <h5>Xin chào, <strong>{{ currentUser?.user }}</strong></h5>
      </div>

      <div class="mb-3">
        <label class="form-label">Mật khẩu mới</label>
        <input
          v-model="password"
          type="password"
          class="form-control"
          placeholder="Nhập mật khẩu mới..."
        />
      </div>

      <button class="btn btn-primary w-100" @click="saveProfile">
        Lưu thay đổi
      </button>
    </div>
  </div>
</template>