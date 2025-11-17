import {create} from "zustand"
import axiosInstance from "../util/axios"
import {toast} from "react-hot-toast"

export const useUserStore = create((set,get)=>({
    user:null,
    loading:false,

     login: async ({ email, password }) => {
        set({ loading: true });

        try {
            const res = await axiosInstance.post("/login", { email, password });
            set({ loading: false, user: res.data.data });
            toast.success("Logged in successfully");
            return true; 
        } catch (error) {
            set({ loading: false });
            toast.error(error.response?.data?.message || "An error occurred");
            return false; 
        }
        },
}))

