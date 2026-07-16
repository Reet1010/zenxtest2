import { createContext, useContext, useState, useCallback } from "react";
import PayModal from "./components/PayModal";

const PayCtx = createContext(null);

export function usePay() {
  return useContext(PayCtx);
}

export function PayProvider({ children }) {
  const [order, setOrder] = useState(null); // { label, amount } or null

  const openPay = useCallback((o) => setOrder(o), []);
  const closePay = useCallback(() => setOrder(null), []);

  return (
    <PayCtx.Provider value={{ openPay, closePay }}>
      {children}
      {order && <PayModal order={order} onClose={closePay} />}
    </PayCtx.Provider>
  );
}
