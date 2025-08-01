import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
} from '@stripe/react-stripe-js';
import { Outlet } from 'react-router';

const stripePromise = loadStripe(import.meta.env.STRIPE_API_KEY);

const options = {
  mode: 'payment' as const,
  amount: 1099,
  currency: 'usd',
  appearance: {},
};

function App() {
  return (
    <>
      
      <Elements stripe={stripePromise} options={options}>
       <Outlet />
      </Elements> 
    </>
  );
}

export default App;