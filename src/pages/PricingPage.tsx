import { useState } from 'react';
import { Check, CreditCard, Landmark, Mail, Smartphone, Wallet, X } from 'lucide-react';
import { PAYPAL_CHECKOUT_LINKS, RELEASE } from '../config/release';

type BillingCycle = 'monthly' | 'annual';
type PlanId = 'starter' | 'pro' | 'team';
type PaymentMethod = 'paypal' | 'card' | 'mobile_money' | 'bank';

interface ServicePlan {
  id: PlanId;
  name: string;
  description: string;
  monthlyPrice: string;
  annualPrice: string;
  monthlyAmount: number;
  annualTotal: string;
  featured: boolean;
  features: string[];
}

const SERVICE_PLANS: ServicePlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Essential cloud and template services for solo developers building on Android.',
    monthlyPrice: '$2.99',
    annualPrice: '$2.49',
    monthlyAmount: 2.99,
    annualTotal: '$29.88 billed once per year',
    featured: false,
    features: [
      'Cloud project sync and backup service',
      'Extended React, Vite, and Node.js template packs',
      'Standard ESL Transfers quota',
      'Email support from klerustumsiime@gmail.com',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Full access to Live Chat, Loading Manager, and Agents Panel services.',
    monthlyPrice: '$9.99',
    annualPrice: '$7.99',
    monthlyAmount: 9.99,
    annualTotal: '$95.88 billed once per year',
    featured: true,
    features: [
      'Everything included in Starter',
      'Live Chat (Voice AI) service access',
      'Priority Loading Manager (ESL Transfers)',
      'Agents Panel workflow services',
      'Priority support and early service releases',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    description: 'Managed Eagle Studio services for developer teams, clubs, and classrooms.',
    monthlyPrice: '$14.99',
    annualPrice: '$11.99',
    monthlyAmount: 14.99,
    annualTotal: '$143.88 billed once per year',
    featured: false,
    features: [
      'Everything included in Pro',
      'Shared team project spaces and templates',
      'Multi-device service seats and setup help',
      'Dedicated assistance from klerustumsiime@gmail.com',
    ],
  },
];

const PAYMENT_METHODS: {
  id: PaymentMethod;
  label: string;
  note: string;
  icon: typeof Wallet;
}[] = [
  {
    id: 'paypal',
    label: 'PayPal',
    note: 'Pay securely using your PayPal balance, bank, or linked card.',
    icon: Wallet,
  },
  {
    id: 'card',
    label: 'Debit / Credit Card',
    note: 'Pay with Visa, Mastercard, or supported international cards.',
    icon: CreditCard,
  },
  {
    id: 'mobile_money',
    label: 'Mobile Money',
    note: 'Request a Mobile Money payment prompt sent to your phone number.',
    icon: Smartphone,
  },
  {
    id: 'bank',
    label: 'Bank Transfer',
    note: 'Receive direct bank transfer details and invoice by email.',
    icon: Landmark,
  },
];

const PRICING_FAQ = [
  {
    question: 'Do I have to pay to download the ES27. Android app?',
    answer:
      'No. The ES27. Android APK is completely free to download and use—including the JSX editor, built-in Terminal ES27 1.0 shell, starter templates, and local LAN preview.',
  },
  {
    question: 'Which payment methods are accepted?',
    answer:
      'Subscriptions support PayPal as the primary option, plus Debit/Credit Cards, Mobile Money, and Bank Transfer.',
  },
  {
    question: 'How does PayPal checkout work?',
    answer:
      'Select any plan and choose PayPal. Once live PayPal links are attached, you will go straight to PayPal Checkout. Until then, your request opens pre-filled for klerustumsiime@gmail.com so you receive a direct PayPal invoice.',
  },
  {
    question: 'Can I keep using the app locally if I cancel a subscription?',
    answer:
      'Yes. Canceling a service subscription only turns off paid services—the ES27. app and all files stored locally inside /data/user/0 remain yours to use for free.',
  },
];

export function PricingPage() {
  const [billing, setBilling] = useState<BillingCycle>('annual');
  const [selectedPlan, setSelectedPlan] = useState<ServicePlan | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('paypal');

  const activeMethod =
    PAYMENT_METHODS.find((m) => m.id === paymentMethod) ?? PAYMENT_METHODS[0];

  const livePayPalUrl = selectedPlan ? PAYPAL_CHECKOUT_LINKS[selectedPlan.id][billing] : '';

  function getSelectedSummary(plan: ServicePlan) {
    return billing === 'annual'
      ? `${plan.annualPrice}/mo (${plan.annualTotal})`
      : `${plan.monthlyPrice}/mo billed monthly`;
  }

  function buildMailtoHref(plan: ServicePlan, method: PaymentMethod) {
    const methodName = PAYMENT_METHODS.find((m) => m.id === method)?.label ?? 'PayPal';
    const subject = encodeURIComponent(
      `Eagle Studio ${plan.name} Subscription (${billing}) — ${methodName}`
    );
    const body = encodeURIComponent(
      `Hello Eagle Studio,\n\nI would like to subscribe to the ${plan.name} service plan.\n\nBilling cycle: ${billing}\nPrice: ${getSelectedSummary(plan)}\nPreferred payment method: ${methodName}\n\nPlease send the payment link or invoice.`
    );
    return `mailto:${RELEASE.contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="yt-hero-canvas min-h-[calc(100vh-4rem)] border-b border-black/[0.06] py-16 transition-colors duration-200 sm:py-24 dark:border-white/[0.08]">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[#3D3D3D] dark:text-white/70">
            {RELEASE.fullName}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#060606] dark:text-white">
            The app is free. Pay only for services.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#2C2C2C] sm:text-lg dark:text-white/75">
            Subscribe to optional Eagle Studio services using PayPal, cards, Mobile Money, or bank
            transfer.
          </p>
        </div>

        {/* Billing Cycle Toggle */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#060606] sm:text-3xl dark:text-white">
              Service subscriptions
            </h2>
            <p className="mt-1 text-sm text-[#4A4A4A] dark:text-white/70">
              {billing === 'annual'
                ? 'Annual billing saves up to 20% across all three tiers.'
                : 'Switch to annual billing to save up to 20%.'}
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-full bg-white/75 p-1 ring-1 ring-black/[0.08] backdrop-blur-md dark:bg-white/[0.08] dark:ring-white/[0.12]"
            role="tablist"
            aria-label="Billing cycle"
          >
            <button
              type="button"
              role="tab"
              aria-selected={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
              className={`min-h-[38px] cursor-pointer rounded-full px-5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] dark:focus-visible:outline-white ${
                billing === 'monthly'
                  ? 'bg-[#060606] text-white dark:bg-white dark:text-[#060606]'
                  : 'text-[#272727] hover:bg-black/5 hover:text-[#060606] dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={billing === 'annual'}
              onClick={() => setBilling('annual')}
              className={`min-h-[38px] cursor-pointer rounded-full px-5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] dark:focus-visible:outline-white ${
                billing === 'annual'
                  ? 'bg-[#060606] text-white dark:bg-white dark:text-[#060606]'
                  : 'text-[#272727] hover:bg-black/5 hover:text-[#060606] dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white'
              }`}
            >
              Annual
            </button>
          </div>
        </div>

        {/* Three Paid Service Subscription Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICE_PLANS.map((plan) => {
            const price = billing === 'annual' ? plan.annualPrice : plan.monthlyPrice;
            const isFeatured = plan.featured;

            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-[28px] border p-7 transition-colors duration-200 sm:p-9 ${
                  isFeatured
                    ? 'border-transparent bg-[#060606] text-white dark:border-white/[0.14] dark:bg-[#17171C]'
                    : 'border-black/[0.07] bg-white/90 text-[#060606] dark:border-white/[0.08] dark:bg-[#121216] dark:text-white'
                }`}
              >
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {plan.name}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isFeatured ? 'text-white/75' : 'text-[#4A4A4A] dark:text-white/70'
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div className="mt-7 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold tracking-tight tabular-nums sm:text-5xl">
                      {price}
                    </span>
                    <span
                      className={`text-sm ${
                        isFeatured ? 'text-white/65' : 'text-[#575757] dark:text-white/55'
                      }`}
                    >
                      per month
                    </span>
                  </div>

                  {billing === 'annual' && (
                    <p
                      className={`mt-1.5 font-mono text-xs tabular-nums ${
                        isFeatured ? 'text-white/60' : 'text-[#575757] dark:text-white/55'
                      }`}
                    >
                      {plan.annualTotal}
                    </p>
                  )}

                  <ul
                    className={`mt-8 space-y-3 border-t pt-7 text-sm ${
                      isFeatured
                        ? 'border-white/[0.12] text-white/85'
                        : 'border-black/[0.08] text-[#3D3D3D] dark:border-white/[0.1] dark:text-white/80'
                    }`}
                  >
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isFeatured ? 'text-[#FF4D6A]' : 'text-[#FF0033] dark:text-[#FF4D6A]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod('paypal');
                      setSelectedPlan(plan);
                    }}
                    className={`inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isFeatured
                        ? 'bg-white text-[#060606] hover:bg-[#E8E4DF] focus-visible:outline-white'
                        : 'bg-[#060606] text-white hover:bg-[#222222] focus-visible:outline-[#060606] dark:bg-white dark:text-[#060606] dark:hover:bg-[#E8E4DF] dark:focus-visible:outline-white'
                    }`}
                  >
                    <Wallet className="h-4 w-4" aria-hidden="true" />
                    <span>Pay with PayPal &amp; more</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Accepted payment methods note */}
        <p className="mt-8 text-center text-sm text-[#4A4A4A] dark:text-white/65">
          Accepted payment options: PayPal · Debit &amp; Credit Cards · Mobile Money · Bank Transfer
        </p>

        {/* Pricing FAQ */}
        <div className="mx-auto mt-20 max-w-3xl border-t border-black/[0.08] pt-14 dark:border-white/[0.1]">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#060606] sm:text-3xl dark:text-white">
            Pricing questions
          </h2>

          <div className="mt-8 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.1] dark:border-white/[0.1]">
            {PRICING_FAQ.map((item) => (
              <div key={item.question} className="py-6">
                <h3 className="font-display text-lg font-semibold text-[#060606] dark:text-white">
                  {item.question}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4A4A4A] dark:text-white/70">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Checkout & Payment Method Modal */}
      {selectedPlan && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Subscribe to ${selectedPlan.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-6 backdrop-blur-sm"
          onClick={() => setSelectedPlan(null)}
        >
          <div
            className="w-full max-w-lg rounded-[32px] border border-black/[0.08] bg-[#FBF9F6] p-7 text-[#060606] shadow-2xl sm:p-8 dark:border-white/[0.1] dark:bg-[#141418] dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#575757] dark:text-white/55">
                  Eagle Studio subscription · {billing}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight">
                  {selectedPlan.name} plan
                </h3>
                <p className="mt-1 font-mono text-sm text-[#3D3D3D] tabular-nums dark:text-white/75">
                  {getSelectedSummary(selectedPlan)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                aria-label="Close checkout"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#060606] transition-opacity hover:opacity-65 dark:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Payment method selector */}
            <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PAYMENT_METHODS.map((method) => {
                const Icon = method.icon;
                const isSelected = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex min-h-[50px] cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                      isSelected
                        ? 'border-[#060606] bg-[#060606] text-white dark:border-white dark:bg-white dark:text-[#060606]'
                        : 'border-black/[0.08] bg-white text-[#272727] hover:border-black/25 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white/80 dark:hover:border-white/25'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{method.label}</span>
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#4A4A4A] dark:text-white/70">
              {activeMethod.note}
            </p>

            {/* Primary action */}
            <div className="mt-7 flex flex-col gap-3">
              {paymentMethod === 'paypal' && livePayPalUrl ? (
                <a
                  href={livePayPalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#060606] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#222222] dark:bg-white dark:text-[#060606] dark:hover:bg-[#E8E4DF]"
                >
                  <Wallet className="h-4 w-4" aria-hidden="true" />
                  <span>Continue to PayPal</span>
                </a>
              ) : (
                <a
                  href={buildMailtoHref(selectedPlan, paymentMethod)}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#060606] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#222222] dark:bg-white dark:text-[#060606] dark:hover:bg-[#E8E4DF]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Request {activeMethod.label} invoice
                  </span>
                </a>
              )}

              <p className="text-center text-xs text-[#575757] dark:text-white/55">
                Payments &amp; invoices are coordinated through {RELEASE.contactEmail}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
