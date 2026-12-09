import { getLineTotal } from "../../Utilities/helper";


export default function ReceiptLine({ line }) {
  return (
    <>
      <div className="receipt-left-container">
        <div className="name-price-container">
          <p>{line.name}</p>
        </div>
        <span>{line.sugar}</span>
       {line.addOns.map((addon) => (
        <span key={addon.id}>Add-ons: {addon.name}</span>
       ))}
      </div>
      <div className="receipt-right-container">
        <p>{line.quantity}</p>
         <span>{getLineTotal(line)} </span>
      </div>

     
    </>
  );
}