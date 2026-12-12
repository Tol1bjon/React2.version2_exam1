import { useSetAtom } from 'jotai';
import React from 'react';
import { useDispatch } from 'react-redux';
import { AddUserA } from '../Store/Jotai';
import { useDataZ } from '../Store/Zustand';
import { addR } from '../Store/Redux';

const Add = ({ open, Onclose }) => {
    const dispatch = useDispatch()
    const AddA = useSetAtom(AddUserA)
    const {addZ} = useDataZ()

    const handleAdd = (e: any) => {
        e.preventDefault()
        const Id = Date.now()
        const newUser = {
            id: Id,
            name: e.target.name.value,
            job: e.target.job.value,
            city: e.target.city.value,
            status: e.target.status.value == "true"
        }
        e.target.reset()
        Onclose()
        dispatch(addR(newUser))
        AddA(newUser)
        addZ(newUser)
    }

    return (
        <dialog open={open}>
            <form onSubmit={handleAdd}>
                <header>
                    <h1>Add User</h1>
                </header>
                <input className='bg-[#f6f3f3] px-[15px] py-[7px] rounded-xl m-[5px]' required type="text" placeholder='Name' name='name' />
                <input className='bg-[#f6f3f3] px-[15px] py-[7px] rounded-xl m-[5px]' required type="text" placeholder='Job' name='job' />
                <input className='bg-[#f6f3f3] px-[15px] py-[7px] rounded-xl m-[5px]' required type="text" placeholder='City' name='city' />
                <select name="status">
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

export default Add;
