import axios from "axios"
import { useEffect, useState } from "react"
import { Header } from "../../components/Header"
import { ProductGrid } from "./ProductsGrid"
import "./HomePage.css"

export function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([])

  useEffect(() => {
    const getProductsData = async () => {
      const response = await axios.get("/api/products")
      setProducts(response.data)
    }
    getProductsData()
  }, [])

  return (
    <>
      <link rel="icon" href="home-favicon.png" />
      <title>Ecommerce Project</title>

      <Header cart={cart} />

      <div className="home-page">
        <ProductGrid products={products} loadCart={loadCart} />
      </div>
    </>
  )
}
