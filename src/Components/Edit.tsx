import React from 'react';
import { useDispatch } from 'react-redux';
import { useDataZ } from '../Store/Zustand';
import { useSetAtom } from 'jotai';
import { EditUserA } from '../Store/Jotai';
import { editR } from '../Store/Redux';

const Edit = ({ user, Onclose }) => {
    const dispatch = useDispatch()
    const {editZ} = useDataZ()
    const EditA = useSetAtom(EditUserA)

    const handleEdit = (e: any) => {
        e.preventDefault()
        const update = {
            id: user?.id,
            name: e.target.name.value,
            job: e.target.job.value,
            city: e.target.city.value,
            status: e.target.status.value == "true"
        }
        Onclose()
        dispatch(editR(update))
        EditA(update)
        editZ(update)
    }

    return (
        <dialog open={user}>
            <form onSubmit={handleEdit}>
                <header>
                    <h1>Edit User</h1>
                </header>
                <input className='bg-[#f6f3f3] px-[15px] py-[7px] rounded-xl' required defaultValue={user?.name} type="text" placeholder='Name' name='name' />
                <input className='bg-[#f6f3f3] px-[15px] py-[7px] rounded-xl' required defaultValue={user?.job} type="text" placeholder='Job' name='job' />
                <input className='bg-[#f6f3f3] px-[15px] py-[7px] rounded-xl' required defaultValue={user?.city} type="text" placeholder='City' name='city' />
                <select name="status" defaultValue={String(user?.status ?? false)}>
                    <option value="true">ACTIVE</option>
                    <option value="false">INACTIVE</option>
                </select>
                <footer>
                    <button onClick={Onclose} type='button'>Cancel</button>
                    <button type='submit'>Save</button>
                </footer>
            </form>
        </dialog>
    );
}

export default Edit;
