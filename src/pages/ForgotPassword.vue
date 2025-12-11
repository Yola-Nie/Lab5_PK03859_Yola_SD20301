<script setup>
import { ref } from 'vue';
import axios from 'axios';
const user=ref('')
const newPassword=ref('')
const resetPassword=async()=>{
    const response=await axios.get("http://localhost:3000/users")
    const check=response.data.find(x=>x.user==user.value)
    if(!check){
      alert("Không tìm thấy tài khoản")
      return
    }
    const pass=Math.random().toString(36).substring(2,8);
    await axios.patch(`http://localhost:3000/users/${check.id}`,{password: pass})
    alert("Lấy mật khẩu thành công")
    newPassword.value=pass
}
</script>
<template>
  <div class="container mt-5" style="max-width: 420px;">
    <div class="card shadow-sm p-4">
      <h3 class="text-center mb-3">🔐 Quên mật khẩu</h3>

      <div class="mb-3">
        <label class="form-label">Tên đăng nhập</label>
        <input 
          v-model="user" 
          type="text" 
          class="form-control" 
          placeholder="Nhập tên đăng nhập..."
        />
      </div>

      <button 
        class="btn btn-primary w-100 mb-3" 
        @click="resetPassword"
      >
        Lấy lại mật khẩu
      </button>

      <div v-if="newPassword" class="alert alert-success text-center">
        <strong>Mật khẩu mới:</strong> {{ newPassword }}
      </div>
    </div>
  </div>
</template>
