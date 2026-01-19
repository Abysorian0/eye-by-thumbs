
import React, { useEffect, useRef, useState } from 'react';
import { Navigate } from 'react-router-dom';

interface SubscribeProps {
  onSubscribe: () => void;
  isSubscribed: boolean;
}

type Tier = 'VISIONARY' | 'DEALER' | 'MARKETER';

const TIERS: Record<Tier, { name: string, price: string, features: string[], clientId: string, planId: string }> = {
  VISIONARY: {
    name: 'Visionary',
    price: '$29.00',
    features: [
      "Unlimited access to 'The Archive'",
      "Exclusive 4K video essays & photo series",
      "Priority booking for consultations",
      "Weekly 'ThUMBS' digest",
      "Digital member ID"
    ],
    clientId: process.env.VITE_PAYPAL_CLIENT_ID_VISIONARY || '',
    planId: process.env.VITE_PAYPAL_PLAN_ID_VISIONARY || ''
  },
  DEALER: {
    name: 'Dealer',
    price: '$99.00',
    features: [
      "All Visionary benefits",
      "Bulk licensing for distribution",
      "Direct API access to assets",
      "Quarterly market reports",
      "Dedicated account manager"
    ],
    clientId: process.env.VITE_PAYPAL_CLIENT_ID_DEALER || '',
    planId: process.env.VITE_PAYPAL_PLAN_ID_DEALER || ''
  },
  MARKETER: {
    name: 'Marketer',
    price: '$149.00',
    features: [
      "All Dealer benefits",
      "White-labeling rights",
      "Custom agency dashboard",
      "Priority content collaboration",
      "Ad-free experience across platforms"
    ],
    clientId: process.env.VITE_PAYPAL_CLIENT_ID_MARKETER || '',
    planId: process.env.VITE_PAYPAL_PLAN_ID_MARKETER || ''
  }
};

const SubscribePage: React.FC<SubscribeProps> = ({ onSubscribe, isSubscribed }) => {
  const paypalContainerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedTier, setSelectedTier] = useState<Tier>('VISIONARY');

  useEffect(() => {
    if (isSubscribed) return;

    const tier = TIERS[selectedTier];
    if (!tier.clientId || !tier.planId) {
      console.warn(`Missing credentials for tier: ${selectedTier}`);
      return;
    }

    // Load/Update PayPal SDK dynamically
    const scriptId = 'paypal-sdk-script';
    const currentScript = document.getElementById(scriptId) as HTMLScriptElement;

    const initButtons = () => {
      // @ts-ignore
      if (window.paypal && paypalContainerRef.current) {
        paypalContainerRef.current.innerHTML = '';

        // @ts-ignore
        window.paypal.Buttons({
          style: {
            shape: 'rect',
            color: 'gold',
            layout: 'vertical',
            label: 'subscribe'
          },
          createSubscription: (data: any, actions: any) => {
            return actions.subscription.create({
              'plan_id': tier.planId
            });
          },
          onApprove: (data: any, actions: any) => {
            console.log('Subscription successful:', data.subscriptionID);
            onSubscribe();
          },
          onError: (err: any) => {
            console.error('PayPal Error:', err);
            setError("The transaction could not be completed at this time.");
          },
          onCancel: () => {
            setError("The subscription process was interrupted.");
          }
        }).render(paypalContainerRef.current);
      }
    };

    // If client ID changed or script doesn't exist, we need to reload it
    if (!currentScript || currentScript.src.indexOf(`client-id=${tier.clientId}`) === -1) {
      if (currentScript) currentScript.remove();

      const script = document.createElement('script');
      script.id = scriptId;
      script.src = `https://www.paypal.com/sdk/js?client-id=${tier.clientId}&vault=true&intent=subscription`;
      script.async = true;
      script.onload = initButtons;
      document.body.appendChild(script);
    } else {
      initButtons();
    }
  }, [onSubscribe, isSubscribed, selectedTier]);

  if (isSubscribed) {
    return <Navigate to="/articles" />;
  }

  return (
    <div className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-6xl font-bold uppercase tracking-tighter mb-4">Membership</h1>
        <p className="text-gray-500 font-serif italic text-lg max-w-xl mx-auto">
          Choose your level of access to the visionary world of eye.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        {(Object.keys(TIERS) as Tier[]).map((key) => (
          <button
            key={key}
            onClick={() => setSelectedTier(key)}
            className={`p-8 border transition-all duration-300 text-left relative overflow-hidden ${selectedTier === key
                ? 'border-white bg-[#080808] scale-[1.02] z-10'
                : 'border-white/10 bg-black/40 hover:border-white/30'
              }`}
          >
            {selectedTier === key && (
              <div className="absolute top-0 right-0 p-2 bg-white text-black text-[8px] font-bold uppercase tracking-widest">
                Selected
              </div>
            )}
            <span className="text-xs font-bold uppercase tracking-[0.5em] text-gray-500">{key}</span>
            <h3 className="text-2xl font-bold uppercase tracking-tight mt-2 mb-4">{TIERS[key].name}</h3>
            <div className="flex items-baseline space-x-2 mb-8">
              <span className="text-3xl font-bold tracking-tighter">{TIERS[key].price}</span>
              <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">/ Month</span>
            </div>
            <ul className="space-y-4">
              {TIERS[key].features.map((feature, i) => (
                <li key={i} className="flex items-start space-x-3 text-[11px] tracking-wide leading-relaxed">
                  <div className="w-1 h-1 rounded-full bg-white mt-1.5 shrink-0"></div>
                  <span className="text-gray-400 uppercase">{feature}</span>
                </li>
              ))}
            </ul>
          </button>
        ))}
      </div>

      <div className="max-w-md mx-auto">
        <div className="bg-[#080808] border border-white/5 p-10 relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full -mr-16 -mt-16"></div>

          <div className="text-center mb-8">
            <span className="text-[10px] uppercase tracking-[0.4em] text-gray-400">Complete Payment</span>
            <h2 className="text-xl font-bold uppercase mt-2">Subscribe to {TIERS[selectedTier].name}</h2>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-950/40 border border-red-500/30 text-red-200 text-[10px] uppercase tracking-widest leading-relaxed">
              {error}
              <button onClick={() => setError(null)} className="block mt-2 font-bold underline">Dismiss</button>
            </div>
          )}

          <div ref={paypalContainerRef} className="w-full min-h-[150px] flex items-center justify-center">
            {!window.paypal && (
              <div className="text-gray-500 text-xs animate-pulse uppercase tracking-widest">Loading PayPal...</div>
            )}
          </div>

          <p className="text-[9px] text-center uppercase tracking-[0.2em] mt-8 text-gray-600 leading-loose">
            Secure payment processing. Subscriptions can be managed via your PayPal dashboard.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SubscribePage;
