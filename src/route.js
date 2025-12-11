import { createWebHistory, createRouter } from "vue-router";
import Home from "./pages/Home.vue"
import Login from "./pages/Login.vue";
import Register from "./pages/Register.vue";
import ForgotPassword from "./pages/ForgotPassword.vue";
import Profile from "./pages/Profile.vue";
import Categories from "./pages/Categories.vue";
import AccountManager from "./pages/AccountManager.vue";
const routes=[
    {path: '/', name:'home', component: Home, meta:{isLogin: false}},
    {path: '/login', name:'login', component: Login, meta:{isLogin: false}},
    {path: '/register', name:'register', component: Register, meta:{isLogin: false}},
    {path: '/forgotpassword', name:'forgotpassword', component: ForgotPassword, meta:{isLogin: false}},
    {path: '/profile', name:'profile', component: Profile, meta:{isLogin: true, role:'user'}},
    {path: '/categories', name:'categories', component: Categories, meta:{isLogin: true, role:'admin'}},
    {path: '/accountmanager', name:'accountmanager', component: AccountManager, meta:{isLogin: true, role:'admin'}},
]
const router=createRouter({
    history:createWebHistory(),
    routes,
})
router.beforeEach((to, from, next)=>{
    console.log('to',to);
    console.log('from',to);
    const user=localStorage.getItem('user');
    if (!to.meta.isLogin) {
        next();
        return;
    }
    if (!user) {
        next({ name: 'login' });
        return;
    }
    const userParse = JSON.parse(user);

    if (to.meta.role === userParse.role) {
        next();
    } else {
        alert("Bạn không có quyền truy cập trang này!");
        next({ name: 'home' });
    }
})
export default router