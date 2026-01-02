import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

const Positions = () => {
  const [allpositions, setallPositions] = useState([]);

  useEffect(() => {
      axios.get("http://localhost:3002/allPositions").then((response) => {
          setallPositions(response.data);
          console.log(response.data);
        });
  }, []);
  return (
    <>
      <h3 className="title">Positions (2)</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&L</th>
              <th>Chg.</th>
            </tr>
          </thead>

          <tbody>
            {allpositions.map((stock, index) => {
              // ✅ correct calculations
              const curValue = stock.price * stock.qty;
              const investment = stock.avg * stock.qty;
              const pnl = curValue - investment;

              // ✅ correct class logic
              const profClass = pnl >= 0 ? "profit" : "loss";
              

              return (
                <tr key={index}>
                  <td>{stock.product}</td>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td className={profClass}>{pnl.toFixed(2)}</td>
                  <td className={profClass}>{stock.net}</td>
                  
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Positions;
