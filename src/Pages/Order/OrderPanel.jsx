import { Link, useNavigate } from "react-router";
import OrderLine from "../../Components/OrderLine/OrderLine.jsx";

export default function OrderPanel({
  order,
  onRemoveOrder,
  onIncreaseQuantity,
  onDecreaseQuantity,
  orderType,
  onOrderTypeChange,
}) {

  const navigate = useNavigate();

  return (
    <>
      {order.length === 0 ? (
        <p>No order Yet!</p>
      ) : (
        order.map((line) => (
          <OrderLine
            key={line.lineId}
            line={line}
            onRemoveOrder={onRemoveOrder}
            onIncreaseQuantity={onIncreaseQuantity}
            onDecreaseQuantity={onDecreaseQuantity}
          />
        ))
      )}

      <button onClick={() => onOrderTypeChange("dine-in")}>Dine-in</button>
      <button onClick={() => onOrderTypeChange("take-out")}>Take-out</button>

      <button onClick={() => navigate("/receipt")} disabled={orderType === null || order.length === 0}>Place Order</button>

      <Link to="/menu">Choose More</Link>
    </>
  );
}
