// src/components/StripePaymentModal.tsx
import { Elements } from "@stripe/react-stripe-js";
import {
    PaymentElement,
    useStripe,
    useElements,
} from "@stripe/react-stripe-js";
import { type FormEvent, useState } from "react";
import './stripe.css'
import { stripePromise } from "./config/stripe";
// ---------- Inner Form ----------
const CheckoutForm = ({ onSuccess, onError }: {
    onSuccess: () => void;
    onError: (msg: string) => void;
}) => {
    const stripe = useStripe();
    const elements = useElements();
    const [isProcessing, setIsProcessing] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        setIsProcessing(true);

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            redirect: "if_required", // ✅ Prevents auto-redirect
        });

        if (error) {
            onError(error.message || "Payment failed");
            setIsProcessing(false);
        } else if (paymentIntent?.status === "succeeded") {
            onSuccess();
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <PaymentElement />
            <button
                type="submit"
                disabled={!stripe || isProcessing}
                style={{ marginTop: "20px", width: "100%" }}
            >
                {isProcessing ? "Processing..." : "Pay Now"}
            </button>
        </form>
    );
};

// ---------- Wrapper with Elements Provider ----------
interface Props {
    clientSecret: string;
    onClose: () => void;
    onSuccess: () => void;
    onError: (msg: string) => void;
}

const StripePaymentModal = ({ clientSecret, onClose, onSuccess, onError }: Props) => {
    return (
        <div className="payment-overlay">
            <div className="payment-modal">
                <button className="close-btn" onClick={onClose}>✕</button>
                <h2>Complete Payment</h2>

                <Elements
                    stripe={stripePromise}
                    options={{
                        clientSecret,
                        appearance: { theme: "stripe" },
                    }}
                >
                    <CheckoutForm onSuccess={onSuccess} onError={onError} />
                </Elements>
            </div>
        </div>
    );
};

export default StripePaymentModal;