import { Link, useParams } from "react-router"
import { Header } from "../../components/Header"
import { TrackingProduct } from "./TrackingProduct"
import "./TrackingPage.css"

export function TrackingPage({ cart }) {
  const { orderId, productId } = useParams()

  return (
    <>
      <link rel="icon" href="tracking-favicon.png" />
      <title>Tracking</title>

      <Header cart={cart} />

      <div className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>

          <TrackingProduct orderId={orderId} productId={productId} />
        </div>
      </div>
    </>
  )
}
