import { MessageCircle } from 'lucide-react';
import { ServicePageLayout } from '@/components/ServicePageLayout';

export function BulkWhatsApp() {
  return (
    <ServicePageLayout
        title="Bulk WhatsApp"
        subtitle="Official WhatsApp messaging for your business"
        description="Send customer updates, campaigns and support messages through the official WhatsApp Business API. MobiWave helps with onboarding, templates and local support, with optional links to SMS, USSD and M-Pesa."
        icon={MessageCircle}
        features={[
          'Official WhatsApp Business API access',
          'Shared inbox, contact and template management',
          'Campaign tools with plan-based access',
          'Developer API included in every plan',
          'Customer webhooks from Professional upwards',
          'AI assistant and automations from Business upwards',
          'Local onboarding and support'
        ]}
        benefits={[
          'One clear monthly subscription, with Meta message charges separate',
          'Choose a plan based on team size and automation needs',
          'Get help with setup and message-template approval',
          'Connect WhatsApp with your other MobiWave communication services'
        ]}
        useCases={[
          {
            title: 'Customer updates',
            description: 'Send order, delivery, appointment and service notifications.'
          },
          {
            title: 'Campaigns and offers',
            description: 'Share approved promotional templates, product details and rich media with opted-in customers.'
          },
          {
            title: 'Customer support',
            description: 'Handle replies in two-way conversations and route messages to your team.'
          },
          {
            title: 'Payments and reminders',
            description: 'Send payment reminders and links that can connect customers to M-Pesa flows.'
          }
        ]}
        pricing={[
          {
            title: 'Basic',
            price: 'KES 3,000',
            unit: '/ month + VAT',
            features: ['1 user', 'Official WhatsApp Business API', 'Shared inbox, contacts and templates', 'Campaign tools (starter access)', 'Developer API included', 'Optional setup: KES 5,000']
          },
          {
            title: 'Professional',
            price: 'KES 5,000',
            unit: '/ month + VAT',
            features: ['2 users', 'Everything in Basic', 'Campaign management', 'Developer API included', 'Customer webhooks', 'Optional setup: KES 5,000']
          },
          {
            title: 'Business',
            price: 'KES 8,000',
            unit: '/ month + VAT',
            features: ['5 users', 'Everything in Professional', 'AI assistant', 'Automations', 'Advanced analytics', 'Optional setup: KES 5,000']
          },
          {
            title: 'Enterprise',
            price: 'KES 20,000',
            unit: '/ month + VAT',
            features: ['Unlimited users', 'Everything in Business', 'Advanced AI and automations', 'Custom integrations', 'Priority support', 'Mandatory setup: KES 30,000']
          }
        ]}
        faqs={[
          {
            question: 'Are WhatsApp message charges included in the subscription?',
            answer: 'No. The monthly subscription covers access to the MobiWave platform. Meta WhatsApp message charges are billed separately and can vary by message category, destination and current Meta rates.'
          },
          {
            question: 'Are contacts and campaigns capped?',
            answer: 'There are no fixed plan caps on contacts or campaigns. Platform safeguards and applicable WhatsApp messaging policies still apply.'
          },
          {
            question: 'Is setup compulsory?',
            answer: 'Setup is optional for Basic, Professional and Business at KES 5,000. Enterprise has a mandatory one-time setup fee of KES 30,000.'
          },
          {
            question: 'Which plans include automation?',
            answer: 'AI assistant and automation capabilities start with Business and are included in Enterprise. Basic and Professional do not include AI or automation. Custom chatbot development can be scoped separately.'
          },
          {
            question: 'What is required for outbound messages?',
            answer: 'Messages sent outside the 24-hour customer service window generally require a Meta-approved template. Customers must also have opted in to receive messages.'
          }
        ]}
        ctaDescription="Compare plans and continue onboarding on MobiWave WA."
        ctaPrimaryHref="https://wap.mobiwave.co.ke"
        ctaPrimaryLabel="Open MobiWave WA"
        ctaShowContactDetails={false}
        ctaShowSecondaryAction={false}
    />
  );
}
