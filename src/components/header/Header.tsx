// import { useState } from "react"

import NavBar from "./NavBar"
import "./Header.css"

function Header() {
//   const [count, setCount] = useState(0)

  return (
    <>
      <div className="header">
        <h1 className="headerTitle">Chup-Chup da Helenice</h1>
        <NavBar/>
      </div>
    </>
  )
}

export default Header