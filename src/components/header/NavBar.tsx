import Button from "../buttons/Button"
import "./NavBar.css"

function NavBar() {

  return (
    <>
    <nav className="NavBar">
      <Button text="Home" onClick={() => console.log("Home clicked")} />
      <Button text="About" onClick={() => console.log("About clicked")} />
      <Button text="Contact" onClick={() => console.log("Contact clicked")} />
    </nav>
    </>
  )
}

export default NavBar