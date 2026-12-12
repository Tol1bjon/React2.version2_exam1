import { useAtom } from 'jotai';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useDataAtom } from './Store/Jotai';
import { useDataZ } from './Store/Zustand';
import Delete from './Components/Delete';
import Add from './Components/Add';
import Edit from './Components/Edit';
import View from './Components/View';

const App = () => {
  const { Data } = useSelector((state: any) => state.data)
  const [DataA] = useAtom(useDataAtom)
  const { DataZ } = useDataZ()
  const [deleteOpen, setDeleteOpen] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(null)
  const [infoOpen, setInfoOpen] = useState(null)
  const [search, setSearch] = useState("")
  const [select, setSelect] = useState('all')

  const arr = Data.map((user: any) => {
    const zustand = DataZ.find((item: any) => item.id == user.id)
    const jotai = DataA.find((item: any) => item.id == user.id)

    return { ...zustand, ...jotai, ...user }
  })


  const filterUser = arr.filter((user: any) => {
    const searchFil = user.name.toLowerCase().includes(search.toLowerCase())
    const selectFil = select === 'all' || String(user.status) === select

    return searchFil && selectFil
  })

  return (
    <>
      <Delete user={deleteOpen} Onclose={() => setDeleteOpen(null)}/>
      <Add open={addOpen} Onclose={() => setAddOpen(false)}/>
      <Edit user={editOpen} Onclose={() => setEditOpen(null)}/>
      <View user={infoOpen} Onclose={() => setInfoOpen(null)}/>








    <div className='flex items-center justify-center py-[25px] px-[200px]'>
      <div className='flex flex-col gap-[20px] w-full'>
        
        <div className='flex justify-between'>
        <button className='py-[7px] px-[15px] font-bold bg-[#0099ff] text-white rounded-xl' onClick={() => setAddOpen(true)}>ADD USER</button>
          <div>
            <input className='bg-[#f6f3f3] px-[15px] py-[7px] rounded-xl' value={search} onChange={(e: any) => setSearch(e.target.value)} type="search" placeholder='Search' />
            <select value={select} onChange={(e: any) => setSelect(e.target.value)}>
              <option value="all">All</option>
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </div>
        </div>
        <table>
          <thead>
            <th className='text-start p-[10px]'>NAME</th>
            <th className='p-[10px]'>CITY</th>
            <th className='p-[10px]'>JOB</th>
            <th className='p-[10px]'>STATUS</th>
            <th className='p-[10px]'>ACTION</th>
          </thead>
        {filterUser.map((user: any) => (
          <tbody key={user.id}>
            <tr>
              <td className='p-[10px]'>{user.name}</td>
              <td className='p-[10px] text-center'>{user.city}</td>
              <td className='p-[10px] text-center'>{user.job}</td>
              <td className='p-[10px] text-center'>{user.status ? "ACTIVE" : "INACTIVE"}</td>
              <td className='p-[10px] text-center'>
                <button className='rounded-xl py-[5px] px-[10px] bg-[red] text-white m-[5px]' onClick={() => setDeleteOpen(user)}>Delete</button>
                <button className='rounded-xl py-[5px] px-[10px] bg-[blue] text-white m-[5px]' onClick={() => setEditOpen(user)}>Edit</button>
                <button className='rounded-xl py-[5px] px-[10px] bg-[black] text-white m-[5px]' onClick={() => setInfoOpen(user)}>View</button>
              </td>
            </tr>
          </tbody>
        ))}
        </table>
      </div>
    </div>
    </>
  );
}

export default App;