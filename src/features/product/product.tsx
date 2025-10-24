// Criar uma box, com Imagem do Produto, Nome, Descrição, Se tiver casquinha escrever qual

import type { Pixu } from "../../types/pixu";
import { toMoney } from "../../utils/math/math";
import "./image.css"
import "./product.css"

function Product(product: Pixu) {
  return (
    <>
    <div className="productContainer">
      <div className="imageIconContainer">
        <img className="imageIcon" src={product.imageUrl} alt="" />
      </div>
      <div className="productDContainer">
        <div className="productDName">
          {product.name}
        </div>
        <div className="productDDesc">
          {product.description}
        </div>
        <div className="productDCrust">
          {product.crust && `Casquinha: ${product.crust}`}
        </div>
        <div className="productDPrice">
          {toMoney(product.price)}
        </div>
      </div>
    </div>
    </>
  )
}

export default Product