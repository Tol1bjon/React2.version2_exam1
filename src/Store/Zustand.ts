import { create } from "zustand";

export const useDataZ = create((set, get) => ({
    DataZ: [
        {
            id: 1,
            status: false
        },
        {
            id: 2,
            status: false
        },
        {
            id: 3,
            status: false
        }
    ],

    deleteZ: (id: any) => set((state: any) => ({ DataZ: state.DataZ.filter((user: any) => user.id != id) })),

    addZ: (user: any) => set((state: any) => ({ DataZ: [...state.DataZ, ...user] })),

    editZ: (user: any) => set((state: any) => ({ DataZ: state.DataZ.map((item: any) => item.id == user.id ? { ...item, ...user } : item) }))
}))