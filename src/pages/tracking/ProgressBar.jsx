export function ProgressBar({ deliveryPercent }) {
  const isPreparing = deliveryPercent < 33
  const isShipped = deliveryPercent >= 33 && deliveryPercent < 100
  const isDelivered = deliveryPercent === 100

  return (
    <>
      <div className="progress-labels-container">
        <div className={`progress-label ${isPreparing && "current-status"}`}>Preparing</div>
        <div className={`progress-label ${isShipped && "current-status"}`}>Shipped</div>
        <div className={`progress-label ${isDelivered && "current-status"}`}>Delivered</div>
      </div>

      <div className="progress-bar-container">
        <div
          className="progress-bar"
          style={{
            width: `${deliveryPercent}%`,
          }}
        ></div>
      </div>
    </>
  )
}
