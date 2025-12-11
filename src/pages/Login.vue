<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
const user=ref('');
const password=ref('');
const account=ref([])
const router=useRouter();
const login=async()=>{
    const response= await axios.get("http://localhost:3000/users");
    account.value=response.data;
    const check=account.value.find(x=>x.user==user.value&&x.password==password.value);
    if(!check){
      alert("Sai tài khoản hoặc mật khẩu")
    }
    else{
      alert("Đăng nhập thành công")
      localStorage.setItem("user",JSON.stringify(check))
      router.push('/')
    }
}
</script>
<template>
  <div class="container mt-5" style="max-width: 420px;">
    <div class="card shadow p-4">
      <h3 class="text-center mb-3">🔐 Đăng Nhập</h3>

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

      <button class="btn btn-primary w-100" @click="login">
        Đăng Nhập
      </button>

      <div class="text-center mt-3">
        <p class="mb-1">
          <router-link to="/register">Chưa có tài khoản? Đăng ký</router-link>
        </p>
        <p>
          <router-link to="/forgotpassword">Quên mật khẩu?</router-link>
        </p>
      </div>
    </div>
  </div>
</template>
