<script setup>
import { ref } from 'vue';
import axios from 'axios';
const user=ref('')
const password=ref('')
const register=async()=>{
  const users=await axios.get("http://localhost:3000/users")
  const check=users.data.find(x=>x.user==user.value)
  if(check){
    alert("Tên đăng nhập đã tồn tại")
    return
  } 
    const response=await axios.post("http://localhost:3000/users",{user: user.value, password: password.value, role: "user"})
    if(response){
      alert("Đăng ký thành công")
    }
}
</script>
<template>
  <div class="container mt-5" style="max-width: 420px;">
    <div class="card shadow-sm p-4">
      <h3 class="text-center mb-3">📝 Đăng ký tài khoản</h3>

      <div class="mb-3">
        <label class="form-label">Tên đăng nhập</label>
        <input
          v-model="user"
          type="text"
          class="form-control"
          placeholder="Nhập tên đăng nhập..."
        />
      </div>

      <div class="mb-3">
        <label class="form-label">Mật khẩu</label>
        <input
          v-model="password"
          type="password"
          class="form-control"
          placeholder="Nhập mật khẩu..."
        />
      </div>

      <button class="btn btn-success w-100" @click="register">
        Đăng ký
      </button>
    </div>
  </div>
</template>