import { useState } from 'react';
import { Link } from 'react-router';
import Tabs from '../components/tabs';
import { tiers } from '../consts';

const Plans = () => {
  const [activeButton, setActiveButton] = useState<string>('Bookkeeping Services');

  return (
    <div className="px-2 py-1 bg-green-200">
      <Tabs activeButton={activeButton} setActiveButton={setActiveButton} />
      <div className="flex items-end w-full bg-white flex-wrap *:min-w-96 *:max-w-xl">
        <div className="flex-1 *:py-3 *:border *:border-gray-200 *:pl-4">
          <div className="bg-green-200 h-[214px] border-none" />
          <p>Bookkeeping Type</p>
          <div>
            <p className="w-[250px]">Monthly Tax-Ready Financial Package (P&L, Balance Sheet, Cash Flow)</p>
          </div>
          <p>Dedicated U.S.-Based Bookkeeper & Support</p>
          <div>
            <p className="w-[250px]">Automated Selling Channel Integration & payout Reconciliation</p>
          </div>
        </div>
        {tiers.map((tier) => (
          <div key={tier.title} className="flex-1 *:border *:border-gray-200 *:text-center *:py-3">
            <div className="*:pb-2">
              <h3 className="text-2xl font-bold">{tier.title}</h3>
              <div className="flex items-baseline gap-1 justify-center">
                <h3 className="text-2xl">{tier.price}</h3>
                <p>Per Month</p>
              </div>
              <p className="font-bold">{tier.range}</p>
              <p>in monthly expenses</p>
              <button className="h-11 bg-green-600 text-white mx-3 w-[calc(100%-24px)] rounded-sm !pb-0">
                <Link to={`/checkout-form/${tier.title.toLowerCase()}`}>{tier.button}</Link>
              </button>
            </div>
            <div>{tier.type}</div>
            <div className="h-[98px] flex items-center justify-center">{tier.reports}</div>
            <div>{tier.usBased ? '✓' : ''}</div>
            <div className="h-[98px] flex items-center justify-center">{tier.integration ? '✓' : ''}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans;