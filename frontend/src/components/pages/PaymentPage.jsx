import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function PaymentPage() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const checkoutItems = JSON.parse(localStorage.getItem("checkoutItems")) || [];
  const total = localStorage.getItem("checkoutTotal") || 0;

  const [userId, setUserId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [processing, setProcessing] = useState(false);

  // 🟣 Fetch user via token
  const fetchUser = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/getprofile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUserId(res.data._id);
    } catch (err) {
      console.error("User fetch failed:", err);
      navigate("/login");
    }
  };

  useEffect(() => {
    if (!token) return navigate("/login");
    fetchUser();
  }, []);

  // 🟣 Handle Payment
  const handlePayment = async () => {
    if (!userId) {
      alert("Login required");
      return navigate("/login");
    }

    setProcessing(true);

    setTimeout(async () => {
      try {
        const response = await axios.post(
          "http://localhost:3000/api/placeorder",
          { userId }
        );

        if (response.status === 201) {
          localStorage.removeItem("checkoutItems");
          localStorage.removeItem("checkoutTotal");

          navigate("/payment-success");
        }
      } catch (err) {
        console.error("Payment error:", err);
        alert("Payment failed. Try again.");
      } finally {
        setProcessing(false);
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-purple-700 mb-8">
        💳 Payment Gateway
      </h1>

      <div className="bg-white w-full max-w-xl p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Select Payment Method
        </h2>

        <div className="space-y-4">
          <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer">
            <input
              type="radio"
              checked={paymentMethod === "card"}
              onChange={() => setPaymentMethod("card")}
            />
            Credit / Debit Card
          </label>

          <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer">
            <input
              type="radio"
              checked={paymentMethod === "upi"}
              onChange={() => setPaymentMethod("upi")}
            />
            UPI (Google Pay / PhonePe)
          </label>

          <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer">
            <input
              type="radio"
              checked={paymentMethod === "cod"}
              onChange={() => setPaymentMethod("cod")}
            />
            Cash on Delivery
          </label>
        </div>

        {/* Total Section */}
        <div className="mt-6 border-t pt-4">
          <p className="text-gray-600">Total to Pay:</p>
          <h2 className="text-3xl font-bold text-green-600">₹{total}</h2>
        </div>

        <button
          onClick={handlePayment}
          disabled={processing}
          className={`w-full mt-6 py-3 rounded-xl text-white text-lg font-semibold transition ${
            processing ? "bg-gray-400" : "bg-purple-600 hover:bg-purple-700"
          }`}
        >
          {processing ? "Processing Payment..." : "Pay Now"}
        </button>
      </div>
    </div>
  );
}
