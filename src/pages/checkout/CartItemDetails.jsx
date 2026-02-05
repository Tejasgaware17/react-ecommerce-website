import axios from "axios"
import { useState, useRef, useEffect } from "react"
import { formatPrice } from "../../utils/money"

export function CartItemDetails({ cartItem, loadCart }) {
  const [isUpdatingQuantity, setIsUpdatingQuantity] = useState(false)
  const [quantity, setQuantity] = useState(cartItem.quantity)
  const quantityInputElement = useRef(null)

  useEffect(() => {
    if (isUpdatingQuantity) {
      quantityInputElement.current.focus()
    }
  }, [isUpdatingQuantity])

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`)
    await loadCart()
  }

  const updateQuantity = async () => {
    if (isUpdatingQuantity) {
      if (quantity === "" || quantity === 0) {
        alert("Please enter a valid quantity")
        return
      }
      await axios.put(`/api/cart-items/${cartItem.productId}`, { quantity })
      await loadCart()
      setIsUpdatingQuantity(false)
    } else {
      setIsUpdatingQuantity(true)
    }
  }

  const updateQuantityInput = event => {
    const value = event.target.value
    if (value === "" || (Number(value) > 0 && !isNaN(value))) {
      setQuantity(value === "" ? "" : Number(value))
    }
  }

  const handleKeyDown = event => {
    if (event.key === "Enter") {
      updateQuantity()
    }
    if (event.key === "Escape") {
      setQuantity(cartItem.quantity)
      setIsUpdatingQuantity(false)
    }
  }

  return (
    <>
      <img className="product-image" src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">{cartItem.product.name}</div>
        <div className="product-price">{formatPrice(cartItem.product.priceCents)}</div>
        <div className="product-quantity">
          <span>
            Quantity:{" "}
            {isUpdatingQuantity ? (
              <input
                className="quantity-input"
                type="text"
                value={quantity}
                onChange={updateQuantityInput}
                onKeyDown={handleKeyDown}
                ref={quantityInputElement}
              />
            ) : (
              <span className="quantity-label">{cartItem.quantity}</span>
            )}
          </span>
          <span className="update-quantity-link link-primary" onClick={updateQuantity}>
            Update
          </span>
          <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
            Delete
          </span>
        </div>
      </div>
    </>
  )
}
