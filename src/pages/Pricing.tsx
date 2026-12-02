import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowRight, HelpCircle, Mail, CreditCard, Gift, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageBanner } from '@/components/PageBanner';
import { TiltCard } from '@/components/TiltCard';

gsap.registerPlugin(ScrollTrigger);

const bulkSMSPlans = [
  {
    name: 'Small Business',
    price: '0.35',
    range: '1 - 50,000',
    unit: 'SMS per month',
    features: [
      'Ksh. 0.35 per SMS',
      'Personalized sender ID',
      'Delivery reports',
      '24/7 support',
      'API access'
    ],
    popular: false
  },
  {
    name: 'Medium Business',
    price: '0.30',
    range: '50,001 - 500,000',
    unit: 'SMS per month',
    features: [
      'Ksh. 0.30 per SMS',
      'Personalized sender ID',
      'Delivery reports',
      '24/7 priority support',
      'API access',
      'Message scheduling'
    ],
    popular: true
  },
  {
    name: 'Large Business',
    price: '0.25',
    range: '500,001 - 2,000,000',
    unit: 'SMS per month',
    features: [
      'Ksh. 0.25 per SMS',
      'Personalized sender ID',
      'Delivery reports',
      '24/7 priority support',
      'API access',
      'Message scheduling',
      'Dedicated account manager'
    ],
    popular: false
  },
  {
    name: 'Enterprise',
    price: '0.20',
    range: 'Above 2,000,000',
    unit: 'SMS per month',
    features: [
      'Ksh. 0.20 per SMS',
      'Personalized sender ID',
      'Delivery reports',
      '24/7 priority support',
      'API access',
      'Message scheduling',
      'Dedicated account manager',
      'Custom integration support'
    ],
    popular: false
  }
];

const ussdPlans = [
  {
    name: 'Dedicated USSD Code',
    description: 'A dedicated USSD code for your organisation. Setup and monthly charges depend on the network and code format. See the USSD service page for the full network rate card.',
    pricing: [
      { label: 'Safaricom setup', value: 'KES 150,000' },
      { label: 'Safaricom monthly', value: 'KES 75,000' },
    ],
    features: [
      'Dedicated codes are subject to the required approvals and mobile-network provisioning',
      'USSD session charges and SMS usage are billed separately at the applicable rates',
      'Published prices exclude VAT. Code availability and provisioning timelines are confirmed during quotation.'
    ]
  },
  {
    name: 'USSD Test-Bed',
    description: 'A 30-day environment for developing menus, connecting APIs and validating sessions before launch.',
    pricing: [
      { label: 'Safaricom (30 days)', value: 'KES 22,400' },
    ],
    features: [
      '30-day development and test access',
      'Validate menu flows and API integration',
      'Session and SMS usage billed separately',
      'Session charges are billed separately'
    ]
  },
  {
    name: 'Shared USSD — 2-Digit Extension',
    description: 'Use a shared shortcode with your own 2-digit extension. The extension is explicitly two digits.',
    pricing: [
      { label: 'Setup fee', value: 'KES 5,000' },
      { label: 'Monthly fee', value: 'KES 8,000' }
    ],
    features: [
      'Shared shortcode with a 2-digit extension',
      'Prepaid billing',
      'Session and SMS usage billed separately',
      'Suitable for services using a shared shortcode'
    ]
  }
];

const shortcodePlans = [
  {
    name: 'Shared Short-Code',
    description: 'Cost-effective solution for businesses sharing a shortcode with others.',
    pricing: [
      { label: 'Cost per Network', value: 'KES 2,500 +VAT' },
      { label: 'Monthly Renewal', value: 'KES 5,000 +VAT' }
    ],
    requirements: [
      '1 Week waiting period',
      'Initial payments',
      'Authorisation letter from organisation',
      'List of preferred short codes'
    ],
    popular: false
  },
  {
    name: 'Dedicated Short-Code',
    description: 'Get your own exclusive shortcode for complete control over your communications.',
    pricing: [
      { label: 'Cost per Network', value: 'KES 15,000 +VAT' },
      { label: 'Monthly Rental', value: 'KES 15,000 +VAT' }
    ],
    requirements: [
      '1 Week waiting period',
      'Initial payments',
      'Authorisation letter from organisation',
      'List of preferred short codes'
    ],
    popular: true
  }
];

const otherServices = [
  {
    icon: Mail,
    name: 'Bulk Email',
    description: 'Send professional email campaigns at scale',
    price: 'Custom',
    unit: 'pricing',
    features: [
      'High deliverability rates',
      'Custom templates',
      'Campaign analytics',
      'List management'
    ]
  },
  {
    icon: CreditCard,
    name: 'M-Pesa Integration',
    description: 'Integrate M-Pesa payments with SMS transaction alerts.',
    price: 'KES 8,000',
    unit: 'one-time setup',
    features: [
      'C2B payment integration',
      'SMS transaction alerts',
      'Sender ID for SMS alerts',
      'Real-time payment notifications'
    ]
  },
  {
    icon: Gift,
    name: 'Airtime & Data Rewards',
    description: 'Incentivize customers instantly',
    price: 'Custom',
    unit: 'pricing',
    features: [
      'Instant airtime delivery',
      'Data bundle rewards',
      'All networks supported',
      'Bulk processing'
    ]
  },
  {
    icon: Headphones,
    name: 'Service Desk',
    description: 'Unified customer support platform',
    price: 'Custom',
    unit: 'pricing',
    features: [
      'Multi-channel support',
      'Ticket management',
      'Agent collaboration',
      'Performance analytics'
    ]
  }
];

const whatsappPlans = [
  {
    name: 'Basic',
    description: 'Essential WhatsApp operations for one user.',
    price: 'KES 3,000',
    platformMessages: '5,000',
    teamSize: '1 user',
    setup: 'Optional setup fee: KES 5,000',
    popular: false,
    features: ['Official WhatsApp Business API', 'Shared inbox', 'Contact management', 'Template management', 'Campaign tools (starter access)', 'Developer API'],
    highlights: ['Developer API included'],
  },
  {
    name: 'Professional',
    description: 'More room for a small team and connected workflows.',
    price: 'KES 5,000',
    platformMessages: '20,000',
    teamSize: '2 users',
    setup: 'Optional setup fee: KES 5,000',
    popular: false,
    features: ['Everything in Basic', 'Campaign management', 'Developer API', 'Customer webhooks'],
    highlights: ['Customer webhooks included'],
  },
  {
    name: 'Business',
    description: 'Advanced customer operations with AI and automation.',
    price: 'KES 8,000',
    platformMessages: '100,000',
    teamSize: '5 users',
    setup: 'Optional setup fee: KES 5,000',
    popular: true,
    features: ['Everything in Professional', 'AI assistant', 'Automations', 'Advanced analytics', 'Customer webhooks'],
    highlights: ['AI and automations included'],
  },
  {
    name: 'Enterprise',
    description: 'Full platform access for larger teams and custom requirements.',
    price: 'KES 20,000',
    platformMessages: 'Unlimited',
    teamSize: 'Unlimited users',
    setup: 'Mandatory setup fee: KES 30,000',
    popular: false,
    features: ['Everything in Business', 'Advanced AI and automations', 'Custom integrations', 'Priority support'],
    highlights: ['Unlimited users', 'Priority support'],
  },
];

export function Pricing() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    sectionRefs.current.forEach((section) => {
      if (!section) return;
      const cards = section.querySelectorAll('.pricing-card');
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          }
        }
      );
    });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <PageBanner
        title="Simple, Transparent Pricing"
        subtitle="Choose the perfect plan for your communication needs. No hidden fees, no surprises."
      />

      {/* Bulk SMS Section */}
      <section ref={(el) => { sectionRefs.current[0] = el; }} className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#5955d1]">
              <span className="h-px w-8 bg-[#5955d1]" />
              BULK SMS
              <span className="h-px w-8 bg-[#5955d1]" />
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Bulk SMS Packages</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Send SMS messages to your customers with our reliable and affordable bulk SMS packages.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bulkSMSPlans.map((plan) => (
              <TiltCard key={plan.name} className="pricing-card" maxTilt={5}>
                <div className={`h-full border-b p-6 ${plan.popular ? 'border-[#1d8c89]' : 'border-gray-200'} relative`}>
                  {plan.popular && (
                    <div className="absolute -top-3 right-4 px-3 py-1 bg-[#1d8c89] text-white text-xs font-medium rounded-full">
                      POPULAR
                    </div>
                  )}
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-sm text-gray-500">KES</span>
                    <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-sm text-gray-500">/SMS</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">{plan.range} {plan.unit}</p>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <Check className="w-4 h-4 text-[#1d8c89] flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-[#5955d1] text-white hover:bg-[#4a46c4]">
                    Get Started
                  </Button>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* USSD Section */}
      <section ref={(el) => { sectionRefs.current[1] = el; }} className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-purple-600">
              <span className="h-px w-8 bg-purple-600" />
              USSD SERVICES
              <span className="h-px w-8 bg-purple-600" />
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">USSD Code Options</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Create interactive USSD menus for customer engagement without internet.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {ussdPlans.map((plan) => (
              <div key={plan.name} className="pricing-card border-b border-gray-200 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{plan.description}</p>
                <div className="space-y-2 mb-4">
                  {plan.pricing.map((item, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">{item.label}</span>
                      <span className="font-semibold text-gray-900">{item.value}</span>
                    </div>
                  ))}
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-[#1d8c89] flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-[#5955d1] text-white hover:bg-[#4a46c4]">
                  Get Started
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 mb-2">
              USSD codes are subject to the required approvals and mobile-network provisioning. Published prices exclude VAT; session charges and SMS usage are billed separately.
            </p>
            <a href="/contact" className="inline-flex items-center gap-2 text-[#5955d1] hover:underline">
              Contact us for custom USSD solutions <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Shortcodes Section */}
      <section ref={(el) => { sectionRefs.current[2] = el; }} className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
              <span className="h-px w-8 bg-orange-600" />
              SHORTCODES
              <span className="h-px w-8 bg-orange-600" />
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">SMS Shortcode Options</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Engage with your customers using easy-to-remember shortcodes for two-way communication.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {shortcodePlans.map((plan) => (
              <div key={plan.name} className={`pricing-card border-b p-6 ${plan.popular ? 'border-[#1d8c89]' : 'border-gray-200'} relative`}>
                {plan.popular && (
                  <div className="absolute -top-3 right-4 px-3 py-1 bg-[#1d8c89] text-white text-xs font-medium rounded-full">
                    POPULAR
                  </div>
                )}
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{plan.description}</p>
                <div className="space-y-2 mb-4">
                  {plan.pricing.map((item, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">{item.label}</span>
                      <span className="font-semibold text-gray-900">{item.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Requirements:</p>
                  <ul className="space-y-1">
                    {plan.requirements.map((req, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <HelpCircle className="w-3 h-3 text-gray-400 flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button className="w-full bg-[#5955d1] text-white hover:bg-[#4a46c4]">
                  Get Started
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 mb-2">
              All shortcodes require approval from the Communication Authority of Kenya.
            </p>
            <a href="/contact" className="inline-flex items-center gap-2 text-[#5955d1] hover:underline">
              Contact us for more information <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* SMS Surveys Section */}
      <section ref={(el) => { sectionRefs.current[3] = el; }} className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1d8c89]">
              <span className="h-px w-8 bg-[#1d8c89]" />
              SMS SURVEYS
              <span className="h-px w-8 bg-[#1d8c89]" />
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">SMS Survey Pricing</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Run two-way SMS surveys using a shared short code.</p>
          </div>
          <div className="max-w-xl mx-auto pricing-card border-b border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">SMS Surveys — Shared Short Code</h3>
            <div className="space-y-2 mb-4">
              {[{ label: 'Setup fee', value: 'KES 5,000' }, { label: 'Monthly fee', value: 'KES 5,000' }].map((item) => (
                <div key={item.label} className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">{item.label}</span>
                  <span className="font-semibold text-gray-900">{item.value}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 mb-6">SMS usage is charged at the standard MobiWave bulk SMS rates.</p>
            <a href="/services/sms-surveys" className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#5955d1] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4a46c4]">
              Explore SMS Surveys <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Bulk WhatsApp Section */}
      <section ref={(el) => { sectionRefs.current[4] = el; }} className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#5955d1]">
              <span className="h-px w-8 bg-[#5955d1]" />
              BULK WHATSAPP
              <span className="h-px w-8 bg-[#5955d1]" />
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Bulk WhatsApp Plans</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Official WhatsApp Business API plans for teams of every size. Platform subscription fees exclude VAT; Meta message charges are separate.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {whatsappPlans.map((plan) => (
              <div
                key={plan.name}
                className={`pricing-card relative flex h-full flex-col border rounded-xl bg-white p-6 ${plan.popular ? 'border-[#1d8c89] shadow-md' : 'border-gray-200'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-6 rounded-full bg-[#1d8c89] px-3 py-1 text-xs font-semibold text-white">
                    MOST POPULAR
                  </div>
                )}
                <div className="mb-5">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="min-h-10 text-sm text-gray-600">{plan.description}</p>
                  <div className="mt-4 flex flex-wrap items-baseline gap-1">
                    <span className="text-3xl font-bold text-[#5955d1]">{plan.price}</span>
                    <span className="text-sm text-gray-500">+ VAT / month</span>
                  </div>
                  {plan.setup && <p className="mt-2 text-xs font-medium text-gray-600">{plan.setup}</p>}
                </div>

                <div className="mb-5 space-y-2 rounded-lg bg-gray-50 p-3">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-gray-600">Platform messages</span>
                    <span className="font-semibold text-gray-900">{plan.platformMessages === 'Unlimited' ? 'Unlimited' : `${plan.platformMessages} / month`}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-gray-600">Team size</span>
                    <span className="font-semibold text-gray-900">{plan.teamSize}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-gray-600">Free Meta messages</span>
                    <span className="font-semibold text-gray-900">1,000 / phone / month</span>
                  </div>
                </div>

                <h4 className="mb-3 text-sm font-semibold text-gray-900">Product capabilities</h4>
                <ul className="mb-6 flex-1 space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-gray-600">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#1d8c89]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <p className="mb-4 text-xs leading-relaxed text-gray-500">
                  Optional onboarding and integration assistance is available on request and billed separately only after you approve the quote.
                </p>
                <a
                  href="https://wap.mobiwave.co.ke/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-auto flex w-full items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-semibold transition-colors ${plan.popular ? 'bg-[#1d8c89] text-white hover:bg-[#177572]' : 'bg-[#5955d1] text-white hover:bg-[#4a46c4]'}`}
                >
                  Ask about {plan.name} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-gray-500">
            Each phone number receives 1,000 free Meta messages per month. Additional Meta charges are billed separately according to Meta's rates.
          </p>
        </div>
      </section>

      {/* Other Services Section */}
      <section ref={(el) => { sectionRefs.current[5] = el; }} className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1d8c89]">
              <span className="h-px w-8 bg-[#1d8c89]" />
              MORE SERVICES
              <span className="h-px w-8 bg-[#1d8c89]" />
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Additional Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our full range of communication and payment solutions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherServices.map((service) => (
              <div key={service.name} className="pricing-card border-b border-gray-200 p-6 transition-colors hover:border-[#5955d1]/40">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{service.description}</p>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-xl font-bold text-[#5955d1]">{service.price}</span>
                  <span className="text-sm text-gray-500">{service.unit}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-[#1d8c89] flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {service.name === 'Bulk WhatsApp' ? (
                  <div className="space-y-2">
                    <a href="https://wap.mobiwave.co.ke" target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center gap-2 rounded-md bg-[#5955d1] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4a46c4]">
                      Get started with MobiWave WA <ArrowRight className="h-4 w-4" />
                    </a>
                    <a href="/services/bulk-whatsapp" className="flex w-full items-center justify-center gap-2 rounded-md border border-[#5955d1] px-4 py-2 text-sm font-medium text-[#5955d1] transition-colors hover:bg-[#5955d1] hover:text-white">
                      View detailed pricing
                    </a>
                  </div>
                ) : (
                  <Button variant="outline" className="w-full border-[#5955d1] text-[#5955d1] hover:bg-[#5955d1] hover:text-white">
                    Get Quote
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Pricing CTA */}
      <section className="bg-[#0a1a25] py-14">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Need a custom package?
          </h2>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            We can tailor a solution just for you. Contact us for custom pricing based on your specific needs.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#5955d1] font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact us for custom pricing <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </div>
  );
}
