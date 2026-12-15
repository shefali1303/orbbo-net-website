
// import React, { useState } from "react";
// import { useLocation, Navigate } from "react-router-dom";
// import "./Checkout.css";
// // import image from "../../assets/powder.avif";

// const Checkout = ({
//   storeName = "Orbbo",
//   onCheckout,
// }) => {
//   const location = useLocation();

//   // Receive product details from ProductPage
//   const cartItems =
//     location.state?.cartItems ||
//     JSON.parse(
//       sessionStorage.getItem("checkoutItems") || "[]"
//     );

//   // Checkout states
//   const [shipping, setShipping] = useState("standard");
//   const [payment, setPayment] = useState("card");
//   const [sameBilling, setSameBilling] = useState(true);
//   const [discountCode, setDiscountCode] = useState("");
//   const [discountMessage, setDiscountMessage] = useState("");
//   const [showSummary, setShowSummary] = useState(false);

//   // Dynamic price calculations
//   const subtotal = cartItems.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );

//   const shippingCost = shipping === "standard" ? 5 : 15;

//   const total = subtotal + shippingCost;

//   // Currency formatting
//   const money = (amount) =>
//     new Intl.NumberFormat("en-US", {
//       style: "currency",
//       currency: "USD",
//     }).format(amount);

//   // Address fields
//   const renderAddress = (prefix) => (
//     <div className="address-fields">
//       <select name={`${prefix}_country`} required>
//         <option value="US">United States</option>
//         <option value="CA">Canada</option>
//         <option value="GB">United Kingdom</option>
//         <option value="AU">Australia</option>
//         <option value="IN">India</option>
//       </select>

//       <div className="field-row">
//         <input
//           name={`${prefix}_first_name`}
//           placeholder="First name"
//           required
//         />

//         <input
//           name={`${prefix}_last_name`}
//           placeholder="Last name"
//           required
//         />
//       </div>

//       <input
//         name={`${prefix}_address`}
//         placeholder="Address"
//         required
//       />

//       <input
//         name={`${prefix}_apartment`}
//         placeholder="Apartment, suite, etc. (optional)"
//       />

//       <div className="field-row three">
//         <input
//           name={`${prefix}_city`}
//           placeholder="City"
//           required
//         />

//         <input
//           name={`${prefix}_state`}
//           placeholder="State"
//           required
//         />

//         <input
//           name={`${prefix}_postal_code`}
//           placeholder="ZIP / Postal code"
//           required
//         />
//       </div>

//       <input
//         type="tel"
//         name={`${prefix}_phone`}
//         placeholder="Phone"
//         required
//       />
//     </div>
//   );

//   // Checkout submission
//   const handleSubmit = (event) => {
//     event.preventDefault();

//     const customer = Object.fromEntries(
//       new FormData(event.currentTarget)
//     );

//     if (!onCheckout) {
//       alert(
//         "Payment is temporarily unavailable. Please try again later."
//       );
//       return;
//     }

//     onCheckout({
//       customer,
//       cartItems,
//       shipping,
//       shippingCost,
//       subtotal,
//       total,
//       payment,
//       sameBilling,
//       discountCode,
//     });
//   };

//   // Discount code handling
//   const handleDiscount = () => {
//     if (!discountCode.trim()) return;

//     setDiscountMessage(
//       "Discount code validation is currently unavailable."
//     );
//   };

//   // Redirect if no product is selected
//   if (!cartItems.length) {
//     return <Navigate to="/product" replace />;
//   }

//   return (
//     <div className="checkout-page">

//       {/* Checkout Header */}
//       {/* <header className="checkout-header">
//         <h1>{storeName}</h1>
//       </header> */}

//       {/* Mobile Order Summary */}
//       <button
//         type="button"
//         className="mobile-summary"
//         onClick={() => setShowSummary(!showSummary)}
//         aria-expanded={showSummary}
//       >
//         <span>
//           {showSummary
//             ? "Hide order summary ▴"
//             : "Show order summary ▾"}
//         </span>

//         <strong>{money(total)}</strong>
//       </button>

//       <main className="checkout-layout">

//         {/* Left Side - Checkout Form */}
//         <div className="checkout-left">

//           <form
//             className="checkout-form"
//             onSubmit={handleSubmit}
//           >

//             {/* Contact Information */}
//             <section>
//               <h2>Contact</h2>

//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email address"
//                 required
//               />

//               <label className="checkbox-label">
//                 <input
//                   type="checkbox"
//                   name="marketing"
//                 />
//                 Email me with news and offers
//               </label>
//             </section>

//             {/* Delivery Address */}
//             <section>
//               <h2>Delivery</h2>

//               {renderAddress("shipping")}
//             </section>

//             {/* Shipping Method */}
//             <section>
//               <h3>Shipping method</h3>

//               <div className="option-group">
//                 {[
//                   ["standard", "Standard shipping", 5],
//                   ["express", "Express shipping", 15],
//                 ].map(([value, label, price]) => (
//                   <label
//                     key={value}
//                     className={`checkout-option ${
//                       shipping === value ? "selected" : ""
//                     }`}
//                   >
//                     <input
//                       type="radio"
//                       name="shipping_method"
//                       value={value}
//                       checked={shipping === value}
//                       onChange={() => setShipping(value)}
//                     />

//                     <span>{label}</span>

//                     <strong>{money(price)}</strong>
//                   </label>
//                 ))}
//               </div>
//             </section>

//             {/* Payment Section */}
//             <section>
//               <h2>Payment</h2>

//               <p className="muted">
//                 Choose your preferred payment method.
//               </p>

//               <div className="option-group">

//                 {/* Credit / Debit Card */}
//                 <label
//                   className={`checkout-option ${
//                     payment === "card" ? "selected" : ""
//                   }`}
//                 >
//                   <input
//                     type="radio"
//                     name="payment_method"
//                     value="card"
//                     checked={payment === "card"}
//                     onChange={() => setPayment("card")}
//                   />

//                   <span>Credit / Debit card</span>

//                   <strong>VISA · MC</strong>
//                 </label>

//                 {payment === "card" && (
//                   <div className="payment-fields">
//                     <div id="secure-payment-element">
//                       Secure payment gateway element
//                       will appear here.
//                     </div>
//                   </div>
//                 )}

//                 {/* PayPal */}
//                 <label
//                   className={`checkout-option ${
//                     payment === "paypal" ? "selected" : ""
//                   }`}
//                 >
//                   <input
//                     type="radio"
//                     name="payment_method"
//                     value="paypal"
//                     checked={payment === "paypal"}
//                     onChange={() => setPayment("paypal")}
//                   />

//                   <span>PayPal</span>
//                 </label>

//               </div>
//             </section>

//             {/* Billing Address */}
//             <section>
//               <h3>Billing address</h3>

//               <label className="checkbox-label">
//                 <input
//                   type="checkbox"
//                   checked={sameBilling}
//                   onChange={(e) =>
//                     setSameBilling(e.target.checked)
//                   }
//                 />

//                 Use shipping address as billing address
//               </label>

//               {!sameBilling && renderAddress("billing")}
//             </section>

//             {/* Pay Now Button */}
//             <button
//               type="submit"
//               className="pay-button"
//             >
//               {payment === "paypal"
//                 ? "Continue to PayPal"
//                 : "Pay now"}
//             </button>

//             {/* Footer Policies */}
//             <footer className="checkout-footer">
//               <a href="/refund-policy">
//                 Refund policy
//               </a>

//               <a href="/shipping-policy">
//                 Shipping policy
//               </a>

//               <a href="/privacy-policy">
//                 Privacy policy
//               </a>

//               <a href="/terms">
//                 Terms of service
//               </a>
//             </footer>

//           </form>
//         </div>

//         {/* Right Side - Dynamic Order Summary */}
//         <aside
//           className={`checkout-right ${
//             showSummary ? "summary-open" : ""
//           }`}
//         >
//           <div className="order-summary">

//             {/* Dynamic Product Details */}
//             {cartItems.map((item) => (
//               <div
//                 className="cart-product"
//                 key={item.id}
//               >

//                 {/* Product Image */}
//                 <div className="product-image">
//                   {item.image ? (
//                     <img
//                       src={item.image}
//                       alt={item.name}
//                     />
//                   ) : (
//                     <span>Product</span>
//                   )}

//                   {/* Product Quantity */}
//                   <span className="quantity-badge">
//                     {item.quantity}
//                   </span>
//                 </div>

//                 {/* Product Name and Variant */}
//                 <div className="product-details">
//                   <strong>{item.name}</strong>

//                   <small>{item.variant}</small>
//                 </div>

//                 {/* Dynamic Product Price */}
//                 <span>
//                   {money(item.price * item.quantity)}
//                 </span>

//               </div>
//             ))}

//             {/* Discount Code */}
//             <div className="discount-row">
//               <input
//                 placeholder="Discount code"
//                 value={discountCode}
//                 onChange={(e) => {
//                   setDiscountCode(e.target.value);
//                   setDiscountMessage("");
//                 }}
//               />

//               <button
//                 type="button"
//                 disabled={!discountCode.trim()}
//                 onClick={handleDiscount}
//               >
//                 Apply
//               </button>
//             </div>

//             {discountMessage && (
//               <p className="muted" role="status">
//                 {discountMessage}
//               </p>
//             )}

//             {/* Subtotal */}
//             <div className="price-row">
//               <span>Subtotal</span>

//               <span>{money(subtotal)}</span>
//             </div>

//             {/* Shipping Cost */}
//             <div className="price-row">
//               <span>Shipping</span>

//               <span>{money(shippingCost)}</span>
//             </div>

//             {/* Dynamic Total */}
//             <div className="price-row total-row">
//               <strong>Total</strong>

//               <div>
//                 <small>USD</small>

//                 <strong>{money(total)}</strong>
//               </div>
//             </div>

//           </div>
//         </aside>

//       </main>
//     </div>
//   );
// };

// export default Checkout;










import React, { useState } from "react";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import "./Checkout.css";
import image from "../../assets/mimosa.png";
import { stripePaymentLinks } from "./stripeConfig";

const Checkout = ({ storeName = "Orbbo", onCheckout }) => {
  const location = useLocation();

  // Receive product details from ProductPage
  const cartItems =
    location.state?.cartItems ||
    JSON.parse(sessionStorage.getItem("checkoutItems") || "[]");

  // Checkout states
  // const [shipping, setShipping] = useState("standard");
  const shipping = "standard";
  const [payment, setPayment] = useState("card");
  const [sameBilling, setSameBilling] = useState(true);
  const [discountCode, setDiscountCode] = useState("");
  const [discountMessage, setDiscountMessage] = useState("");
  const [showSummary, setShowSummary] = useState(false);
  const navigate = useNavigate();

  // Dynamic price calculations
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // const shippingCost = shipping === "standard" ? 5 : 15;

  const shippingCost = cartItems.reduce(
    (total, item) =>
      total + (item.id === "variant-2-2lbs" ? 50 : 30) * item.quantity,
    0,
  );

  const total = subtotal + shippingCost;

  // Currency formatting
  const money = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  // Address fields
  const renderAddress = (prefix) => (
    <div className="address-fields">
      <select name={`${prefix}_country`} required>
        <option value="US">United States</option>
        <option value="CA">Canada</option>
        <option value="GB">United Kingdom</option>
        <option value="AU">Australia</option>
        <option value="IN">India</option>
      </select>

      <div className="field-row">
        <input
          name={`${prefix}_first_name`}
          placeholder="First name"
          required
        />

        <input name={`${prefix}_last_name`} placeholder="Last name" required />
      </div>

      <input name={`${prefix}_address`} placeholder="Address" required />

      <input
        name={`${prefix}_apartment`}
        placeholder="Apartment, suite, etc. (optional)"
      />

      <div className="field-row three">
        <input name={`${prefix}_city`} placeholder="City" required />

        <input name={`${prefix}_state`} placeholder="State" required />

        <input
          name={`${prefix}_postal_code`}
          placeholder="ZIP / Postal code"
          required
        />
      </div>

      <input type="tel" name={`${prefix}_phone`} placeholder="Phone" required />
    </div>
  );

  // Checkout submission
  // const handleSubmit = (event) => {
  //   event.preventDefault();

  //   const customer = Object.fromEntries(
  //     new FormData(event.currentTarget)
  //   );

  //   if (!onCheckout) {
  //     alert(
  //       "Payment is temporarily unavailable. Please try again later."
  //     );
  //     return;
  //   }

  //   onCheckout({
  //     customer,
  //     cartItems,
  //     shipping,
  //     shippingCost,
  //     subtotal,
  //     total,
  //     payment,
  //     sameBilling,
  //     discountCode,
  //   });
  // };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (payment === "card") {
      const selectedProduct = cartItems[0];

      const paymentLink = stripePaymentLinks[selectedProduct?.id];

      if (!paymentLink) {
        alert("Stripe payment is unavailable for this variant.");
        return;
      }

      window.location.href = paymentLink;
      return;
    }

    const customer = Object.fromEntries(new FormData(event.currentTarget));

    // Zelle Payment
    if (payment === "zelle") {
      const order = {
        orderId: `ORB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
        customer,
        cartItems,
        shipping,
        shippingCost,
        subtotal,
        total,
        payment: "zelle",
        paymentStatus: "pending",
        orderDate: new Date().toISOString(),
      };

      sessionStorage.setItem("pendingOrder", JSON.stringify(order));

      navigate("/order-confirmation", {
        state: { order },
      });

      window.scrollTo(0, 0);

      return;
    }

    // Existing payment functionality
    if (!onCheckout) {
      alert("Payment is temporarily unavailable. Please try again later.");
      return;
    }

    onCheckout({
      customer,
      cartItems,
      shipping,
      shippingCost,
      subtotal,
      total,
      payment,
      sameBilling,
      discountCode,
    });
  };

  // Discount code handling
  const handleDiscount = () => {
    if (!discountCode.trim()) return;

    setDiscountMessage("Discount code validation is currently unavailable.");
  };

  // Redirect if no product is selected
  if (!cartItems.length) {
    return <Navigate to="/product" replace />;
  }

  return (
    <div className="checkout-page">
      {/* Checkout Header */}
      {/* <header className="checkout-header">
        <h1>{storeName}</h1>
      </header> */}

      {/* Mobile Order Summary */}
      <button
        type="button"
        className="mobile-summary"
        onClick={() => setShowSummary(!showSummary)}
        aria-expanded={showSummary}
      >
        <span>
          {showSummary ? "Hide order summary ▴" : "Show order summary ▾"}
        </span>

        <strong>{money(total)}</strong>
      </button>

      <main className="checkout-layout">
        {/* Left Side - Checkout Form */}
        <div className="checkout-left">
          <form className="checkout-form" onSubmit={handleSubmit}>
            {/* Contact Information */}
            <section>
              <h2>Contact</h2>

              <input
                type="email"
                name="email"
                placeholder="Email address"
                required
              />

              <label className="checkbox-label">
                <input type="checkbox" name="marketing" />
                Email me with news and offers
              </label>
            </section>

            {/* Delivery Address */}
            <section>
              <h2>Delivery</h2>

              {renderAddress("shipping")}
            </section>

            {/* Shipping Method */}
            <section>
              <h3>Shipping method</h3>

              <div className="option-group">
                <label className="checkout-option selected">
                  <input
                    type="radio"
                    name="shipping_method"
                    value="standard"
                    checked={true}
                    readOnly
                  />

                  <span>Worldwide Shipping</span>

                  <strong>{money(shippingCost)}</strong>
                </label>
              </div>
            </section>

            {/* Payment Section */}
            <section>
              <h2>Payment</h2>

              <p className="muted">Choose your preferred payment method.</p>

              <div className="option-group">
                {/* Zelle Payment Instructions */}
                {payment === "zelle" && (
                  <div className="zelle-payment-info">
                    <p>
                      After placing your order and completing your Zelle
                      payment, please send your payment reference number to:
                    </p>

                    <strong>orbboco@gmail.com</strong>

                    <p>
                      Your order will be processed once your payment has been
                      verified.
                    </p>
                  </div>
                )}

                <label
                  className={`checkout-option ${
                    payment === "card" ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment_method"
                    value="card"
                    checked={payment === "card"}
                    onChange={() => setPayment("card")}
                  />

                  <span>Credit / Debit Card (Stripe)</span>

                  {/* <strong>VISA · MC</strong> */}
                </label>
              </div>
            </section>

            {/* Billing Address */}
            <section>
              <h3>Billing address</h3>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={sameBilling}
                  onChange={(e) => setSameBilling(e.target.checked)}
                />
                Use shipping address as billing address
              </label>

              {!sameBilling && renderAddress("billing")}
            </section>

            {/* Pay Now Button */}

            <button type="submit" className="pay-button">
              {payment === "zelle"
                ? "Place order"
                : payment === "paypal"
                  ? "Continue to PayPal"
                  : "Pay with Stripe"}
            </button>

            {/* Footer Policies */}
            {/* <footer className="checkout-footer">
              <a href="/refund-policy">Refund policy</a>

              <a href="/shipping-policy">Shipping policy</a>

              <a href="/privacy-policy">Privacy policy</a>

              <a href="/terms">Terms of service</a>
            </footer> */}
          </form>
        </div>

        {/* Right Side - Dynamic Order Summary */}
        <aside
          className={`checkout-right ${showSummary ? "summary-open" : ""}`}
        >
          <div className="order-summary">
            {/* Dynamic Product Details */}
            {cartItems.map((item) => (
              <div className="cart-product" key={item.id}>
                {/* Product Image */}
                <div className="product-image">
                  {/* {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                    />
                  ) : (
                    <span>Product</span>
                  )} */}
                  <img src={image} alt={item.name} />

                  {/* Product Quantity */}
                  <span className="quantity-badge">{item.quantity}</span>
                </div>

                {/* Product Name and Variant */}
                <div className="product-details">
                  <strong>{item.name}</strong>

                  <small>{item.variant}</small>
                </div>

                {/* Dynamic Product Price */}
                <span>{money(item.price * item.quantity)}</span>
              </div>
            ))}

            {/* Discount Code */}
            <div className="discount-row">
              <input
                placeholder="Discount code"
                value={discountCode}
                onChange={(e) => {
                  setDiscountCode(e.target.value);
                  setDiscountMessage("");
                }}
              />

              <button
                type="button"
                disabled={!discountCode.trim()}
                onClick={handleDiscount}
              >
                Apply
              </button>
            </div>

            {discountMessage && (
              <p className="muted" role="status">
                {discountMessage}
              </p>
            )}

            {/* Subtotal */}
            <div className="price-row">
              <span>Subtotal</span>

              <span>{money(subtotal)}</span>
            </div>

            {/* Shipping Cost */}
            <div className="price-row">
              <span>Shipping</span>

              <span>{money(shippingCost)}</span>
            </div>

            {/* Dynamic Total */}
            <div className="price-row total-row">
              <strong>Total</strong>

              <div>
                <small>USD</small>

                <strong>{money(total)}</strong>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default Checkout;
