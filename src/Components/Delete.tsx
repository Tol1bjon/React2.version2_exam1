import { useSetAtom } from 'jotai';
import React from 'react';
import { useDispatch } from 'react-redux';
import { DeleteA } from '../Store/Jotai';
import { useDataZ } from '../Store/Zustand';
import { deleteR } from '../Store/Redux';

const Delete = ({ user, Onclose }) => {
    const dispatch = useDispatch()
    const DelA = useSetAtom(DeleteA)
    const {deleteZ} = useDataZ()

    const handleDelete = () => {
        dispatch(deleteR(user.id))
        DelA(user.id)
        deleteZ(user.id)
        Onclose()
    }

    return (
        <dialog open={user} className=''>
            <h1>Are you sure you want to delete {user?.name}?</h1>
            <div>
                <button className='rounded-xl py-[5px] px-[10px] bg-[black] text-white' onClick={Onclose}>No</button>
                <button className='rounded-xl py-[5px] px-[10px] bg-[red] text-white' onClick={handleDelete}>Yes</button>
            </div>
        </dialog>
    );
}

export default Delete;
