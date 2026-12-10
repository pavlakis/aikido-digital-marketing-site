const members = { type: 'members', label: 'Members' }
const dojo = { type: 'dojo', label: 'Dojo', children: [members] }
const affiliate = (...dojos) => ({ type: 'affiliate', label: 'Affiliate', children: dojos })
const organisation = (label, ...children) => ({ type: 'organisation', label, children })
const memberAllowance = 'Up to 500'

export const subscriptions = [
  {
    topic: 'organisation', title: 'Organisation', structure: 'Single-tier', annual: true, price: '£200',
    description: 'For organisations directly managing their own dojos and members.',
    includes: ['One organisation', 'One or more dojos', memberAllowance + ' members',
      'Centralised organisational administration', 'Dojo and membership management'],
    members: memberAllowance, tree: organisation('Organisation', dojo, dojo, dojo)
  },
  {
    topic: 'organisation-with-affiliates', title: 'Organisation with Affiliates', structure: 'Multi-tier', annual: true, price: '£350',
    description: 'For organisations managing their own dojos alongside a network of affiliates with their own dojos and members.',
    includes: ['One parent organisation', 'Up to five affiliates', 'Multiple dojos across the organisational network',
      memberAllowance + ' members', 'Delegated affiliate administration', 'Centralised organisational oversight'],
    members: memberAllowance, tree: organisation('Organisation', dojo, affiliate(dojo, dojo), affiliate(dojo))
  },
  {
    topic: 'umbrella-organisation', title: 'Umbrella Organisation or Governing Body', structure: 'Multi-organisation', price: 'Bespoke pricing',
    description: 'For umbrella organisations and governing bodies responsible for two or more organisations.',
    includes: ['Two or more organisations', 'Multi-organisation oversight', 'Support for single-tier and multi-tier organisations',
      'Affiliate and dojo management', 'Tailored membership allowances', 'Individually negotiated subscription'],
    members: 'Tailored',
    tree: { type: 'umbrella', label: 'Umbrella Organisation or Governing Body', children: [
      organisation('Organisation A', dojo, dojo), organisation('Organisation B', dojo, affiliate(dojo))
    ] }
  }
]

export const comparison = [
  ['Annual subscription', subscriptions.map(plan => plan.price)],
  ['Organisational structure', subscriptions.map(plan => plan.structure)],
  ['Organisations', ['1', '1', '2 or more']],
  ['Dojos', ['Multiple', 'Multiple', 'Multiple']],
  ['Members', subscriptions.map(plan => plan.members)],
  ['Affiliates', ['Not applicable', 'Up to 5', 'Tailored']],
  ['Affiliate administration', ['No', 'Yes', 'Supported']],
  ['Multi-organisation oversight', ['No', 'No', 'Yes']],
  ['Managed onboarding', ['Yes', 'Yes', 'Yes']]
]

export const pricingFaqs = [
  ['Can my organisation register directly?',
    'Organisation onboarding is managed directly by Aikido Digital. Please get in touch to discuss your requirements and arrange onboarding.'],
  ['What is the difference between a dojo and an affiliate?',
    'A dojo is a training club through which members are managed. An affiliate is an administrative entity operating under a parent organisation and can manage one or more dojos of its own.'],
  ['Can my organisation manage multiple dojos without affiliates?',
    'Yes. An organisation can directly manage multiple dojos without requiring the Organisation with Affiliates subscription.'],
  ['What if my organisation has more than 500 members?',
    "Please contact us to discuss a subscription appropriate for your organisation's requirements."],
  ['What if my organisation has more than five affiliates?',
    'Please contact us to discuss your organisational structure and subscription requirements.'],
  ['Who is the Umbrella Organisation or Governing Body subscription for?',
    'This subscription is designed for umbrella organisations and governing bodies responsible for two or more organisations. Pricing is individually negotiated based on their requirements.'],
  ['How often are subscriptions billed?',
    'Standard organisation subscriptions are priced annually. Arrangements for umbrella organisations and governing bodies are agreed individually.']
]
