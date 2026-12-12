import { atom } from "jotai";

export const useDataAtom = atom([
    {
        id: 1,
        name: "Rajabov Tolibjon",
        city: "Dushanbe"
    },
    {
        id: 2,
        name: "Nazarov Umar",
        city: "Khujand"
    },
    {
        id: 3,
        name: "Kenjazoda Muhammad",
        city: "Dushanbe"
    }
])

export const DeleteA = atom(null, (get, set, id) => {
    set(useDataAtom, get(useDataAtom).filter((user: any) => user.id != id))
})

export const AddUserA = atom(null, (get, set, user: any) => {
    set(useDataAtom, [...get(useDataAtom), ...user])
})

export const EditUserA = atom(null, (get, set, user: any) => {
    set(useDataAtom, get(useDataAtom).map((item: any) => item.id == user.id ? { ...item, ...user } : item))
})