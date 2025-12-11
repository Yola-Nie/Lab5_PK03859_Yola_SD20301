<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { Modal } from 'bootstrap';
const newUser=ref({
    user:'',
    password:'',
    role:''
})
const detailUser=ref({
  id:'',
  user:'',
  password:'',
  role:''
})
const user=JSON.parse(localStorage.getItem("user"))
const modalEl = ref(null);
let modalInstance = null;
const modalElEdit = ref(null);
let modalInstanceEdit=null;
const users=ref([])
const deleteUser=async(id)=>{
  const isConfirm=confirm("Bạn có chắc muốn xóa tài khoản này không?")
  if(!isConfirm) return;
    const response=await axios.delete(`http://localhost:3000/users/${id}`)
    if(response){
      alert("Xóa tài khoản thành công");
    }
    load()
}
const AddUser=async()=>{
    const payload = { ...newUser.value };
    var response=await axios.post("http://localhost:3000/users",payload)
    if(response){
      alert("Thêm thành công")
    }
    load()
}
const Detail=async(id)=>{
  const response= await axios.get(`http://localhost:3000/users/${id}`)
  detailUser.value=response.data
  handleOpenEdit()
}
const EditUser=async(id)=>{
  const response =await axios.patch(`http://localhost:3000/users/${id}`,{user:detailUser.value.user, password: detailUser.value.password, role: detailUser.value.role })
  if(response){
    alert("Cập nhật thành công");
  }
  load()
}
const load=async()=>{
    var response=await axios.get("http://localhost:3000/users")
    users.value=response.data.filter(x=>x.id!=user.id);
}
const handleOpenEdit=()=>{
  modalInstanceEdit.show()
}
const handleOpenCreate=()=>{
  modalInstance.show()
}
onMounted(()=>{
  if (modalEl.value) {
    modalInstance = new Modal(modalEl.value);
  }
  if(modalElEdit.value){
    modalInstanceEdit = new Modal(modalElEdit.value);
  }
  load()
});
</script>
<template>
  <div class="container py-4">

    <h2 class="mb-4 text-center">Quản lý tài khoản</h2>

    <!-- Button mở modal thêm -->
    <div class="mb-3 text-end">
      <button class="btn btn-primary" @click="handleOpenCreate">
        <i class="bi bi-plus-circle"></i> Thêm tài khoản
      </button>
    </div>

    <!-- Bảng danh sách -->
    <table class="table table-bordered table-striped table-hover text-center align-middle">
      <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Username</th>
          <th>Role</th>
          <th width="180">Hành động</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="u in users" :key="u.id">
          <td>{{ u.id }}</td>
          <td>{{ u.user }}</td>
          <td>
            <span
              class="badge"
              :class="u.role === 'admin' ? 'bg-danger' : 'bg-secondary'"
            >
              {{ u.role }}
            </span>
          </td>
          <td>
            <button @click="Detail(u.id)" class="btn btn-warning btn-sm me-2">
              <i class="bi bi-pencil-square"></i> Sửa
            </button>
            <button @click="deleteUser(u.id)" class="btn btn-danger btn-sm">
              <i class="bi bi-trash"></i> Xóa
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal Thêm tài khoản -->
    <div class="modal fade" ref="modalEl" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content shadow">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">Thêm tài khoản</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">Username</label>
              <input v-model="newUser.user" type="text" class="form-control" />
            </div>

            <div class="mb-3">
              <label class="form-label">Password</label>
              <input v-model="newUser.password" type="text" class="form-control" />
            </div>

            <div class="mb-3">
              <label class="form-label">Role</label>
              <select v-model="newUser.role" class="form-control">
                <option value="">-- Chọn vai trò --</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
            </div>

            <button @click="AddUser" class="btn btn-success w-100">
              Thêm mới
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Sửa tài khoản -->
    <div class="modal fade" ref="modalElEdit" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content shadow">
          <div class="modal-header bg-warning">
            <h5 class="modal-title">Sửa tài khoản</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">ID</label>
              <input v-model="detailUser.id" readonly type="text" class="form-control" />
            </div>

            <div class="mb-3">
              <label class="form-label">Username</label>
              <input v-model="detailUser.user" type="text" class="form-control" />
            </div>

            <div class="mb-3">
              <label class="form-label">Password</label>
              <input v-model="detailUser.password" type="text" class="form-control" />
            </div>

            <div class="mb-3">
              <label class="form-label">Role</label>
              <select v-model="detailUser.role" class="form-control">
                <option value="">-- Chọn vai trò --</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
            </div>

            <button @click="EditUser(detailUser.id)" class="btn btn-primary w-100">
              Lưu thay đổi
            </button>
          </div>

        </div>
      </div>
    </div>

  </div>
</template>
