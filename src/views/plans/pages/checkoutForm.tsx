import { useState, type FormEvent } from 'react';
import {
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { useParams } from 'react-router';

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { plan } = useParams(); 

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    // Trigger form validation and wallet collection
    const { error: submitError } = await elements.submit();
    if (submitError) {
      setErrorMessage(submitError.message ?? 'An error occurred');
      return;
    }

    // Create the PaymentIntent and include the plan in the request
    const res = await fetch('/create-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan: plan }), // Send the plan to the server
    });

    const { client_secret: clientSecret } = await res.json() as { client_secret: string };

    const { error } = await stripe.confirmPayment({
      elements,
      clientSecret,
      confirmParams: {
        return_url: `https://example.com/order/${plan}/complete`,
      },
    });

    if (error) {
      setErrorMessage(error.message ?? 'Payment failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className='w-[50%] min-w-sm mx-auto mt-12 '>
      <PaymentElement />
      <div className='flex justify-center'>
        
    
      <button type="submit" disabled={!stripe || !elements} className='bg-blue-500 text-white hover:cursor-pointer rounded-2xl px-6 py-3 mt-4'>
        Pay for {plan+' plan' || 'your plan'} {/* Display the plan name */}
      </button>
        </div>
      {errorMessage && <div>{errorMessage}</div>}
    </form>
  );
};

export default CheckoutForm;