import { DeliveryDate } from "./DeliveryDate"
import { CartItemDetail } from "./cartItemDetail"

export function OrderSummary({ deliveryOptions, cart }) {
  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 &&
        cart.map(cartItem => {
          return (
            <div key={cartItem.productId} className="cart-item-container">
              <DeliveryDate deliveryOptions={deliveryOptions} cartItem={cartItem} />

              <div className="cart-item-details-grid">
                <CartItemDetail deliveryOptions={deliveryOptions} cartItem={cartItem} />
              </div>
            </div>
          )
        })}
    </div>
  )
}
