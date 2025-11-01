import React from 'react'

const CreateTask = () => {
  return (
    <div className='mt-7 border-transparent rounded-xl'>
        <form action="" className='w-full bg-zinc-900 flex flex-wrap items-start justify-between'>
            <div className='w-1/2'>
               
             <div className='px-4 py-3'>
                <h3>Task Title</h3>
            <input type="text" placeholder='Make a UI design' name="" id="" className='border-1 rounded-md border-zinc-400 w-2/3 px-3 py-0.5 mt-1' />
            </div>
             <div className='px-4 py-1'>
                <h3>Date</h3>
            <input type="date" className='border-1 rounded-md border-zinc-400 w-2/3 px-3 py-0.5'/>
            </div>
              <div className='px-4 py-1'>
                <h3>Assign To</h3>
            <input type="text" name="" id=""placeholder='Employee Name' className='border-1 rounded-md border-zinc-400 w-2/3 px-3 py-0.5 mt-1' />
            </div>
            <div className='px-4 py-1'>
                 <h3>Category</h3>
            <input type="text" name="" id=""placeholder='Design ,dev,etc' className='border-1 rounded-md border-zinc-400 w-2/3 px-3 py-0.5 mt-1 mb-5' />
            </div>
            </div>
           
            <div className='w-1/2 flex flex-col items-start mt-1'>
            <h3 className=''>Description</h3>
            <textarea name="" id="" cols="30" rows="7" className='border-1 rounded-md border-zinc-400 w-2/3 px-3 py-0.5 mt-2'></textarea>
            <button className='border-emerald-500 rounded-sm border-2 w-2/3 py-2 bg-emerald-500 mt-2'>Create Task</button>
            </div>
           
           
             
           
            
           
        </form>
      </div>
  )
}

export default CreateTask
