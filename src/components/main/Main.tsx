// import { useState } from "react"
import Product from "../../features/product/product";
import type { Pixu } from "../../types/pixu"
import "./Main.css"

const products: Pixu[] = [
  {
    id: 1,
    name: "Maracuja",
    description: "Muito Gostoso",
    imageUrl: "https://tiavi.com.br/wp-content/uploads/2023/05/maracuja-1.jpg",
    crust: null,
    quantity: 10,
    price: 3
  },
  {
    id: 2,
    name: "Maracuja com Casquinha",
    description: "Muito Gostoso",
    imageUrl: "https://i.ytimg.com/vi/8r_L2UwwETE/maxresdefault.jpg",
    crust: "Chocolate",
    quantity: 150,
    price: 3.1
  },
  {
    id: 3,
    name: "Ninho com Nuttella",
    description: "Muito Gostoso",
    imageUrl: "https://i.ytimg.com/vi/KaYInXEAc6E/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDkg7hk0pAak8napjzX5pzAxc_WSw",
    crust: null,
    quantity: 20,
    price: 3.155
  },
]

function Main() {
//   const [count, setCount] = useState(0)

  return (
    <>
      <div className="main">
        <div className="mainProductContainer">
          {products.map((product) => {
            return <Product {...product}/>;
          })}
        </div>
      </div>
    </>
  )
}

export default Main