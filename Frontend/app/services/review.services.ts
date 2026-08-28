import axios from "axios"
import { storeToRefs } from "pinia"
import { useAuthStore } from "~/stores/auth.store";

const api = axios.create({
    baseURL: "http://localhost:5000",
    withCredentials: true
})

export const review = async (code: string, language: string, reviewType: string, description: string, title: string) => {  
    const authStore = useAuthStore();
    const { token } = storeToRefs(authStore);
    const response = await api.post("/api/review/", { code, language, reviewType, description, title }, {
        headers: {
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNzk2NjZiMGYyNDllZDQwNzBlYzYxMCIsInNlc3Npb25JZCI6IjZhOGE4YjFhNWJiOGZiYzliMzcyNmM2MCIsImlhdCI6MTc4NzQ2NDQ3NCwiZXhwIjoxNzg3NDY4MDc0fQ.iJQAXeNALk71wCm-e5K4KFDxq66P18zmd2oq6TuHi2A`
        }
    })
    return response.data
}
 