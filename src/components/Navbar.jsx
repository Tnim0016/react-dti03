import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div style={{ textAlign: "center", color: "blue"}}>
      <Link style={{ textDecoration: "none" }} to = '/'> |Home| </Link>
      <Link style={{ textDecoration: "none" }} to = '/about'> About| </Link>
      <Link style={{ textDecoration: "none" }} to = '/contact'> Contact| </Link>
      <Link style={{ textDecoration: "none" }} to = '/user/register'> Register| </Link>
      <Link style={{ textDecoration: "none" }} to = '/sau/iot/gallery'> Gallery| </Link>
      <hr/>
    </div>
  )
}

export default Navbar
