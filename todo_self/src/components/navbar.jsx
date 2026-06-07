import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
    <h1 className='logo-text'>todo</h1>
      
   <ul>
    <li className='Add-task'><Link to="/Add-task">Add task</Link></li>
   </ul>
  </nav>
  )
}

export default Navbar
