import { type RouteObject } from "react-router";
import AppLayout from "../layout/appLayout";
import Plans from "../views/plans/pages/plans";
import CheckoutForm from "../views/plans/pages/checkoutForm";

export const routes: RouteObject[] = [
  {
    errorElement: <>Error Page</>,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            index: true,
            element: <Plans />,             
          },
          {
            path: '/checkout-form/:plan',
            element: <CheckoutForm />,
          }
        ]
      }
    ]
  }
];