import MenuList from "../Pages/MenuList/MenuList.jsx";
import OrderPanel from "../Pages/Order/OrderPanel.jsx";
import ItemDetails from "../Components/Modal/ItemDetails.jsx";
import Receipt from "../Pages/Receipt/Receipt.jsx";
import coffeeMenu from "../Data/MenuData.js";
import { Routes, Route, Navigate } from "react-router";
import { useState } from "react";

export default function CafePage() {
  const [order, setOrder] = useState([]);
  const [orderType, setOrderType] = useState(null);

  // Dinadagdagan ng 1 ang quantity ng isang line.
  // Ipinapasa sa OrderPanel bilang onIncreaseQuantity (+ button). Tapos ipapasa ulit sa OrderLine.
  function handleIncreaseQuantity(lineId) {
    setOrder((prev) => prev.map((line) => (line.lineId === lineId ? { ...line, quantity: line.quantity + 1 } : line)));
  }

  // Binabawasan ng 1 ang quantity (hindi bababa sa 1).
  // Ipinapasa sa OrderPanel bilang onDecreaseQuantity (- button). Tapos ipapasa ulit sa OrderLine.
  function handleDecreaseQuantity(lineId) {
    setOrder((prev) =>
      prev.map((line) => (line.lineId === lineId ? { ...line, quantity: Math.max(1, line.quantity - 1) } : line)),
    );
  }

  // Tinatanggal ang isang line sa order.
  // Ipinapasa sa OrderPanel bilang onRemoveOrder (Remove button). Tapos ipapasa ulit sa OrderLine.
  function handleRemoveOrder(lineId) {
    setOrder((prev) => prev.filter((line) => line.lineId !== lineId));
  }

  // Gumagawa ng susi mula sa mga add-ons para maikumpara ang dalawang listahan.
  // Ginagamit lang sa loob ng handleAddToOrder.
  function getAddOnKey(addOns) {
    return addOns
      .map((addOn) => addOn.id)
      .sort()
      .join();
  }

  // Nagdadagdag ng line sa order, o pinag-merge kung pareho ang item, sugar, at add-ons.
  // Ipinapasa sa ItemDetails (Route na /details/:productId) bilang onAddToOrder (Confirm button).
  function handleAddToOrder(line) {
    setOrder((prev) => {
      const match = prev.find(
        (existing) =>
          existing.id === line.id &&
          existing.sugar === line.sugar &&
          getAddOnKey(existing.addOns) === getAddOnKey(line.addOns),
      );

      if (match) {
        return prev.map((existing) =>
          existing.lineId === match.lineId ? { ...existing, quantity: existing.quantity + line.quantity } : existing,
        );
      }

      return [...prev, line];
    });
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/menu" replace />} />
      <Route path="/menu" element={<MenuList />} />
      <Route
        path="/details/:productId/:name"
        element={<ItemDetails items={coffeeMenu} onAddToOrder={handleAddToOrder} />}
      />
      <Route
        path="/order"
        element={
          <OrderPanel
            order={order}
            onRemoveOrder={handleRemoveOrder}
            onIncreaseQuantity={handleIncreaseQuantity}
            onDecreaseQuantity={handleDecreaseQuantity}
            orderType={orderType}
            onOrderTypeChange={setOrderType}
          />
        }
      />
      <Route path="/receipt" element={<Receipt order={order} orderType={orderType} />} />
    </Routes>
  );
}
