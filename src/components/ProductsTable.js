import React from "react";

function ProductsTable({ products }) {
  if (!products || products.length === 0) {
    return <p>No product data available.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="inventory-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Inventory</th>
            <th>Avg Sales</th>
            <th>Lead Time</th>
            <th>Reorder Probability</th>
            <th>Suggestion</th>
          </tr>
        </thead>

        <tbody>
          {products.slice(0, 20).map((p) => (
            <tr key={p.id} className={p.suggestion === "Reorder" ? "reorder" : ""}>
              <td>{p.name}</td>
              <td>{p.inventory}</td>
              <td>{p.avgSales}</td>
              <td>{p.leadTime}</td>
              <td>{p.reorderProbability.toFixed(2)}</td>
              <td className="suggestion">{p.suggestion}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductsTable;
