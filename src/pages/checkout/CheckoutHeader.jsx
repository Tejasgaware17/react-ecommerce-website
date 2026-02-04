import { NavLink } from "react-router"
import Logo from "../../assets/logo.png"
import MobileLogo from "../../assets/mobile-logo.png"
import CheckoutLockIcon from "../../assets/icons/checkout-lock-icon.png"
import "./CheckoutHeader.css"

export function CheckoutHeader({ cart }) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  return (
    <div className="checkout-header">
      <div className="header-content">
        <div className="checkout-header-left-section">
          <NavLink to="/">
            <img className="logo" src={Logo} />
            <img className="mobile-logo" src={MobileLogo} />
          </NavLink>
        </div>

        <div className="checkout-header-middle-section">
          Checkout (
          <NavLink className="return-to-home-link" to="/">
            {totalItems > 0 ? (totalItems === 1 ? "1 item" : `${totalItems} items`) : "No items"}
          </NavLink>
          )
        </div>

        <div className="checkout-header-right-section">
          <img src={CheckoutLockIcon} />
        </div>
      </div>
    </div>
  )
}
