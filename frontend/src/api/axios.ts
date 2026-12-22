import axios from "axios"

const apiClient=axios.create({
    baseURL:import.meta.env.VITE_API_URL,
    withCredentials:true,
    timeout:1000
})

console.log

export default apiClient