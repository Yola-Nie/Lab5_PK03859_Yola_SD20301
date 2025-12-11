<script setup>
import { ref,onMounted } from 'vue';
import axios from 'axios';
import { Modal } from 'bootstrap';
const categorieName =ref('')
const categoriesList=ref([])
const modalElEdit=ref(null)
let modalInstanceEdit=null
const detailCategories=ref({
    id:'',
    name:''
})
const addCate=async()=>{
    const response=await axios.post("http://localhost:3000/categories", {name:categorieName.value})
    if(response){
        alert("Thêm danh mục thành công")
    }
    else{
        alert("Thêm danh mục thất bại")
    }
    load()
}
const deleteCate=async(id)=>{
    let isConfirm=confirm("Bạn có chắc muốn xóa danh mục này không?")
    if(!isConfirm) return
    const response=await axios.delete(`http://localhost:3000/categories/${id}`)
    if(response){
        alert("Xóa thành công")
    }
    else{
        alert("Xóa không thành công")
    }
    load()
}
const Detail=async(id)=>{
    const response=await  axios.get(`http://localhost:3000/categories/${id}`)
    detailCategories.value=response.data
    modalInstanceEdit.show()
}
const Edit=async(id)=>{
    const response= await axios.patch(`http://localhost:3000/categories/${id}`,{name: detailCategories.value.name})
    if(response){
        alert("Sửa thành công")
    }
    load()
}
const load=async()=>{
    const response=await axios.get("http://localhost:3000/categories");
    categoriesList.value=response.data;
}
onMounted(()=>{
    if(modalElEdit.value){
        modalInstanceEdit=new Modal(modalElEdit.value)
    }
    load()
})
</script>
<template>
    <div class="container py-4">

    <h2 class="text-center mb-4">Quản lý danh mục</h2>

    <!-- Form thêm danh mục -->
    <div class="card p-3 mb-4 shadow-sm">
      <div class="row g-2">
        <div class="col-9">
          <input v-model="categorieName" class="form-control" placeholder="Tên danh mục" />
        </div>
        <div class="col-3">
          <button @click="addCate" class="btn btn-primary w-100">
            <i class="bi bi-plus-circle"></i> Thêm
          </button>
        </div>
      </div>
    </div>

    <!-- Danh sách danh mục -->
    <table class="table table-bordered table-hover text-center align-middle">
      <thead class="table-dark">
        <tr>
          <th width="80">ID</th>
          <th>Tên danh mục</th>
          <th width="200">Hành động</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="c in categoriesList" :key="c.id">
          <td>{{ c.id }}</td>
          <td>{{ c.name }}</td>
          <td>
            <button class="btn btn-warning btn-sm me-2" @click="Detail(c.id)">
              <i class="bi bi-pencil-square"></i> Sửa
            </button>

            <button class="btn btn-danger btn-sm" @click="deleteCate(c.id)">
              <i class="bi bi-trash"></i> Xóa
            </button>
          </td>
        </tr>
      </tbody>
    </table>

  </div>

    <!-- Modal Sửa tài khoản -->
    <div class="modal fade" ref="modalElEdit" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content shadow">
          <div class="modal-header bg-warning">
            <h5 class="modal-title">Sửa danh mục</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">ID</label>
              <input v-model="detailCategories.id" readonly type="text" class="form-control" />
            </div>

            <div class="mb-3">
              <label class="form-label">Name</label>
              <input v-model="detailCategories.name" type="text" class="form-control" />
            </div>

            <button @click="Edit(detailCategories.id)" class="btn btn-primary w-100">
              Lưu thay đổi
            </button>
          </div>

        </div>
      </div>
    </div>
</template>