import { useState } from 'react'
import { stockbillProducts } from '../../data/playgroundData'

export default function StockBillSim() {
  const [inventory, setInventory] = useState(stockbillProducts)
  const [invoiceCounter, setInvoiceCounter] = useState(8420)
  const [cart, setCart] = useState([
    { ...stockbillProducts[0], quantity: 2 },
    { ...stockbillProducts[1], quantity: 4 }
  ])
  const [invoice, setInvoice] = useState(null)
  const [transactionLog, setTransactionLog] = useState([])
  const [processing, setProcessing] = useState(false)

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const updateQuantity = (productId, delta) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.id === productId) {
            const newQty = item.quantity + delta
            return newQty > 0 ? { ...item, quantity: newQty } : null
          }
          return item
        })
        .filter(Boolean)
    })
  }

  const subtotal = cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0)
  const totalGst = cart.reduce((acc, item) => acc + item.unitPrice * item.quantity * item.gstRate, 0)
  const grandTotal = subtotal + totalGst

  const processTransaction = () => {
    if (cart.length === 0 || processing) return
    setProcessing(true)

    const nextCount = invoiceCounter + 1
    setInvoiceCounter(nextCount)
    const invoiceNum = `INV-2026-${nextCount}`
    const timestamp = '2026-11-07T01:30:00Z'

    const logSteps = [
      `[PostgreSQL] BEGIN TRANSACTION ISOLATION LEVEL READ COMMITTED;`,
      ...cart.map(
        (item) => `[SQL] SELECT stock FROM inventory_items WHERE id = '${item.id}' FOR UPDATE;`
      ),
      ...cart.map(
        (item) =>
          `[SQL] UPDATE inventory_items SET stock = stock - ${item.quantity} WHERE id = '${item.id}';`
      ),
      `[SQL] INSERT INTO billing_invoices (invoice_no, total, gst, customer_id, created_at) VALUES ('${invoiceNum}', ${grandTotal.toFixed(2)}, ${totalGst.toFixed(2)}, 'CUST-DISTRIB-48', '${timestamp}');`,
      `[SQL] INSERT INTO customer_ledger (entry_type, amount, balance_after) VALUES ('DEBIT_INVOICE', ${grandTotal.toFixed(2)}, 4280.00);`,
      `[PostgreSQL] COMMIT; -- Transaction committed cleanly.`
    ]

    setTransactionLog(logSteps)

    // Deduct stock in state
    setInventory((prev) => {
      return prev.map((prod) => {
        const inCart = cart.find((c) => c.id === prod.id)
        if (inCart) {
          return { ...prod, stock: Math.max(0, prod.stock - inCart.quantity) }
        }
        return prod
      })
    })

    setInvoice({
      number: invoiceNum,
      timestamp,
      items: [...cart],
      subtotal,
      gst: totalGst,
      total: grandTotal
    })

    setCart([])
    setProcessing(false)
  }

  return (
    <div className="playground-card stockbill-sim">
      <div className="sim-meta-header">
        <div>
          <span className="sim-badge">STOCKBILL // TRANSACTIONAL BILLING ENGINE</span>
          <h4 className="sim-title">FMCG Inventory Depletion &amp; PostgreSQL ACID Commit</h4>
        </div>
        <div className="sim-status-tag">DJANGO REST + POSTGRESQL SIMULATION</div>
      </div>

      <div className="stockbill-workbench-grid">
        {/* Product Catalog */}
        <div className="stockbill-catalog-col">
          <span className="col-heading">DISTRIBUTOR WAREHOUSE STOCK (POSTGRESQL 3NF)</span>
          <div className="product-table-wrapper">
            <table className="fmcg-table">
              <thead>
                <tr>
                  <th>Product SKU</th>
                  <th>Category</th>
                  <th>Rate (&#8377;)</th>
                  <th>Live Stock</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((prod) => (
                  <tr key={prod.id}>
                    <td>
                      <strong>{prod.name}</strong>
                      <span className="sku-sub">{prod.id}</span>
                    </td>
                    <td>{prod.category}</td>
                    <td>&#8377;{prod.unitPrice}</td>
                    <td>
                      <span className={`stock-badge ${prod.stock < 50 ? 'low' : ''}`}>
                        {prod.stock} units
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="add-cart-btn"
                        onClick={() => addToCart(prod)}
                        disabled={prod.stock === 0}
                      >
                        Add +
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Cart & Transaction Terminal */}
        <div className="stockbill-cart-col">
          <span className="col-heading">ACTIVE BILLING REGISTER &amp; DISPATCH</span>
          {cart.length === 0 ? (
            <div className="cart-empty-state">
              <span>Cart is empty. Select products from the warehouse catalog above.</span>
            </div>
          ) : (
            <div className="cart-active-state">
              <div className="cart-lines-list">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item-row">
                    <div className="cart-item-info">
                      <span className="item-title">{item.name}</span>
                      <span className="item-calc">
                        {item.quantity} &times; &#8377;{item.unitPrice} (GST {(item.gstRate * 100)}%)
                      </span>
                    </div>
                    <div className="cart-qty-controls">
                      <button type="button" onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity">-</button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity">+</button>
                    </div>
                    <div className="cart-item-total">
                      &#8377;{(item.unitPrice * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-financial-summary">
                <div className="summary-line">
                  <span>Subtotal:</span>
                  <span>&#8377;{subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-line">
                  <span>Estimated Tax (GST):</span>
                  <span>&#8377;{totalGst.toFixed(2)}</span>
                </div>
                <div className="summary-line grand">
                  <span>Invoice Grand Total:</span>
                  <span>&#8377;{grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="button"
                className="process-transaction-btn"
                onClick={processTransaction}
                disabled={processing}
              >
                {processing ? 'Executing DB Transaction...' : 'COMMIT ATOMIC TRANSACTION &rarr;'}
              </button>
            </div>
          )}

          {/* Database Transaction Log */}
          {transactionLog.length > 0 && (
            <div className="db-transaction-log">
              <span className="log-heading">POSTGRESQL TRANSACTION EXECUTION STREAM</span>
              <div className="log-body">
                {transactionLog.map((step, idx) => (
                  <div key={idx} className="sql-log-line">{step}</div>
                ))}
              </div>
            </div>
          )}

          {/* Generated Invoice Preview */}
          {invoice && (
            <div className="invoice-receipt-card">
              <div className="receipt-header">
                <div>
                  <span className="receipt-badge">TAX INVOICE GENERATED</span>
                  <h4>{invoice.number}</h4>
                </div>
                <span className="receipt-date">{new Date(invoice.timestamp).toLocaleDateString()}</span>
              </div>
              <p className="receipt-party">Customer: Dist. Wholesale Hub #48 &bull; Status: POSTED TO LEDGER</p>
              <div className="receipt-total-row">
                <span>Final Billed Amount:</span>
                <strong>&#8377;{invoice.total.toFixed(2)}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="sim-footer-note">
        <strong>Backend Architecture Note:</strong> StockBill operates on a Django REST Framework backend with PostgreSQL relational schema, not MERN. This interactive module demonstrates database-level atomicity and row locking on the client.
      </footer>
    </div>
  )
}
