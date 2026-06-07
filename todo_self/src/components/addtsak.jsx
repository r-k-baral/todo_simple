import React from 'react'

const Addtsak = () => {
  return (
    <div className='taskpar'>
    <div className='taskAdd-par'>
      <h1 className='add_task-form'>Add Task</h1>
      <form action="post">
        <label htmlFor="username">Usernsme</label>
        <input type="text" placeholder='ADD Title' id='username' name='username' />
        <label htmlFor="pwd">Password</label>
        <input type="password" placeholder='ADD task' id='pwd' name='password' />
        <button>Submit</button>
      </form>
    </div>
    </div>
  )
}

export default Addtsak
