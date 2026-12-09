import ReceiptLine from '../../Components/ReceiptLine/ReceiptLine.jsx';
import { getLineTotal } from '../../Utilities/helper.js';
import { Link } from 'react-router';


export default function Receipt({ order, orderType }) {

  const grandTotal = order.reduce((sum, line) => sum + getLineTotal(line), 0 );
  return (
    <>
     {order.map((line) => (
        <ReceiptLine
        key={line.lineId}
        line={line}
        />
     ))}

     <p>{orderType}</p>
     <p>Total: {grandTotal}</p>

      <Link to="/order">Back to order</Link>
    </>
  );
}
