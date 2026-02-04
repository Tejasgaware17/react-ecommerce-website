import dayjs from "dayjs"
import axios from "axios"
import { useEffect, useState } from "react"
import { ProgressBar } from "./ProgressBar"

export function TrackingProduct({ orderId, productId }) {
  const [order, setOrder] = useState(null)

  useEffect(() => {
    const fetchTrackingData = async () => {
      const response = await axios.get(`/api/orders/${orderId}?expand=products`)
      setOrder(response.data)
    }
    fetchTrackingData()
  }, [orderId])

  if (!order) {
    return <div>No product found</div>
  }

  const orderProduct = order.products.find(orderProduct => orderProduct.productId === productId)

  const totalDeliveryTimeMs = orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs
  const timePassedMs = dayjs().valueOf() - order.orderTimeMs

  let deliveryPercent = (timePassedMs / totalDeliveryTimeMs) * 100
  if (deliveryPercent > 100) {
    deliveryPercent = 100
  }

  return (
    <>
      <div className="delivery-date">
        {deliveryPercent >= 100 ? "Delivered on" : "Arriving on"}{" "}
        {dayjs(orderProduct.estimatedDeliveryTimeMs).format("dddd, MMMM D")}
      </div>

      <div className="product-info">{orderProduct.product.name}</div>

      <div className="product-info">Quantity: {orderProduct.quantity}</div>

      <img className="product-image" src={orderProduct.product.image} />

      <ProgressBar deliveryPercent={deliveryPercent} />
    </>
  )
}
