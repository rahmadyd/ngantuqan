/**
 * The English dictionary.
 *
 * English is the source language. The Indonesian dictionary in id.ts has the
 * same shape, so TypeScript refuses to build if a key is missing or renamed.
 *
 * Strings that come from the database (project titles, service descriptions,
 * testimonials) are not here: those are content, and they carry their own
 * locale. See src/lib/queries/content.ts.
 */
export const en = {
  nav: {
    primary: "Primary",
    mobile: "Mobile",
    work: "Work",
    services: "Services",
    shop: "Shop",
    about: "About",
    contact: "Contact",
    search: "Search products",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    siteMenu: "Site menu",
    skipToContent: "Skip to content",
    language: "Language",
    switchTo: "Switch to {language}",
    startProject: "Start a Project",
    home: "Home",
  },
  cart: {
    label: "Cart",
    count: "Cart, {count} item",
    countPlural: "Cart, {count} items",
  },
  common: {
    from: "From",
    save: "Save {percent}%",
    view: "View",
    details: "Details",
    viewProject: "View project",
    dayTurnaround: "{count} day turnaround",
    typicalTurnaround: "Typical turnaround",
    revisionPolicy: "Revision policy",
    days: "{count} days",
    range: "{from} to {to}",
    fileFormat: "File format",
    demoContent: "Demo content",
    coverArtwork: "Cover artwork for {title}",
    previewArtwork: "Preview artwork for {title}",
    lastUpdated: "Last updated {date}",
    clearSearch: "Clear search",
    updatingResults: "Updating results",
    loading: "Loading the page",
    previous: "Previous",
    next: "Next",
    page: "Page {number}",
    notTranslated: "This document is published in English. A translation is in preparation.",
  },
  hero: {
    eyebrow: "Opening",
    title: "Original illustration for any project.",
    lede: "ngantuqan creates original artwork with clear pricing, a simple process, and complete delivery.",
    ctaWork: "See the work",
    ctaDiscover: "Explore the work",
    ctaContact: "Start a project",
    statProjects: "Projects delivered",
    statClients: "Happy clients",
    artworkCaption: "Placeholder artwork. Replace before launch.",
  },
  works: {
    eyebrow: "Selected work",
    title: "Projects we've completed",
    lede: "A selection of our recent work. Every project is made to the client's needs and delivered ready to use.",
    button: "View all work",
    link: "Open the full portfolio",
    emptyTitle: "No selected work yet",
    emptyDescription:
      "Published projects will appear here. Browse the portfolio to see the latest available work.",
  },
  servicesOverview: {
    eyebrow: "Services",
    title: "Custom illustration services",
    lede: "Original artwork, clear pricing, clear deliverables, and clear turnaround from the start.",
    emptyTitle: "No services published yet",
    emptyDescription:
      "Illustration services will appear here.",
  },
  studio: {
    eyebrow: "Studio",
    title: "One artist, original artwork, full attention.",
    body1: "ngantuqan is an independent illustrator creating original artwork for your projects. We shape each piece around your needs, from first sketches until final files are handed over.",
    body2: "Before we start, we make sure the theme, format, budget and schedule are clear to both sides, so the result matches what you expect and there are no surprises along the way.",
    button: "About the studio",
    quote:
      "You should know what you're getting before the project begins.",
    quoteAttribution: "Our commitment",
    link: "Get in touch",
  },
  products: {
    eyebrow: "Shop",
    title: "Available products",
    lede: "Items made by ngantuqan that you can buy right away.",
    button: "Visit the shop",
    emptyTitle: "No products yet",
    emptyDescription:
      "New products will appear here when ready.",
  },
  why: {
    eyebrow: "Why",
    title: "Four things we hold to",
    reasons: [
      {
        title: "Original artwork",
        body: "Every piece starts with artwork made for the project, not recycled stock.",
      },
      {
        title: "Project-ready files",
        body: "We check the artwork for the format, scale and delivery needs of the project.",
      },
      {
        title: "Clear communication",
        body: "You always know where the project stands, and we raise any problem early.",
      },
      {
        title: "Transparent pricing",
        body: "Cost, scope and schedule are agreed before the work begins.",
      },
    ],
  },
  testimonials: {
    eyebrow: "Testimonials",
    title: "What our clients say",
    emptyTitle: "No client notes yet",
    emptyDescription:
      "Verified feedback from completed projects will appear here.",
  },
  cta: {
    eyebrow: "Let's work together",
    title1: "Need original artwork?",
    title2: "Tell us what you need and we'll prepare a quote.",
    lede: "Send a theme, a first idea or any references you have. We'll reply within two working days with follow-up questions and an estimate of scope and cost.",
    button: "Start a project",
    secondary: "See our services",
  },
  footer: {
    navigate: "Navigate",
    elsewhere: "Elsewhere",
    legal: "Legal",
    rights: "© {year} ngantuqan. All rights reserved.",
    email: "Email",
  },
  work: {
    eyebrow: "Portfolio",
    metaDescription:
      "Original illustration by ngantuqan.",
    title: "Our work.",
    lede: "Browse original artwork. Filter by category or search by title.",
    filterAll: "All work",
    searchPlaceholder: "Search projects by title",
    searchLabel: "Search projects by title",
    emptyTitle: "No projects match that",
    emptyDescription:
      "Try a different category, or clear the search to see everything published.",
    clearFilters: "Clear filters",
    category: "Category",
    year: "Year",
    client: "Client",
    inProgress: "In progress",
    projectFallback: "Project",
    designFallback: "Design",
    galleryEyebrow: "Final Artwork",
    galleryTitle: "The gallery",
    galleryAlt: "{title} artwork",
    ctaEyebrow: "Want a similar project?",
    ctaTitle: "Start a similar project",
    relatedEyebrow: "Related Projects",
    relatedTitle: "More like this",
    related: "Related work",
    next: "Next project",
    previous: "Previous project",
    servicesTitle: "Services",
    contactTitle: "Need something like this?",
    contactLede:
      "Tell us about your project. We'll reply with questions, an estimated scope and a realistic timeline.",
    contactButton: "Start a project",
    deliverables: "What you get",
    gallery: "Gallery",
  },
  shop: {
    buyOnLynk: "Buy on Lynk.id",
    buyOnGumroad: "Buy on Gumroad",
    noPurchaseLinks: "Purchase links are not available yet.",
    externalDelivery: "Payment and download are handled by the selected store.",
    eyebrow: "Shop",
    metaDescription:
      "Products from ngantuqan. Original illustration, ready to buy.",
    title: "Products made by ngantuqan.",
    lede: "Original illustration, made into products. Browse available items, check what's inside, and buy. Physical items ship from Indonesia; any digital products are instant downloads.",
    filterAll: "All products",
    searchPlaceholder: "Search products by title...",
    searchLabel: "Search products by title",
    sort: "Sort",
    sortNewest: "Newest",
    sortPriceAsc: "Price, low to high",
    sortPriceDesc: "Price, high to low",
    emptyTitle: "Nothing here yet",
    emptyDescription:
      "No products match that filter. Try another category, or clear the filter to browse everything.",
    clearFilters: "Clear filters",
    addToCart: "Add to cart",
    addedToCart: "Added to cart",
    buyNow: "Buy now",
    downloadNote: "Instant download after payment is confirmed",
    download: "Download",
    readyToSave: "{file}: ready, click to save",
    license: "License",
    printFormat: "Print format",
    includes: "What's inside",
    customTitle: "Want custom artwork?",
    customLede:
      "We create original artwork around your theme, characters, or brand.",
    customButton: "Request a Custom Design",
    description: "Description",
    backToShop: "Back to shop",
    previewAlt: "{title} preview",
    deliveryLabel: "Delivery",
    instantDownload: "Instant download",
    licenseTitle: "How you can use it",
    licenseFallback:
      "Usage rights are confirmed before purchase or commissioning. Physical product purchases do not transfer copyright unless explicitly agreed in writing.",
    licenseLink: "Read the full License",
    stickerType: "Sticker type",
    stickerSize: "Size",
    material: "Material",
    waterproof: "Waterproof",
    packContents: "Pack contents",
    packageType: "Package type",
    sizeGuide: "Size guide",
    careInstructions: "Care instructions",
    inStock: "In stock",
    outOfStock: "Out of stock",
    lowStock: "Only {count} left",
    preOrder: "Pre-order",
    estimatedShip: "Ships in {count} business days",
    shippingInfo: "Ships from Indonesia. Flat rate within Indonesia; international rates at checkout.",
  },
  services: {
    eyebrow: "Services",
    metaDescription:
      "Custom illustration services from ngantuqan. Original artwork for any project.",
    title: "Custom illustration.",
    lede: "Every service comes with pricing, deliverables, and a stated turnaround, so you know what you're ordering before you order it.",
    allServices: "All services",
    serviceFallback: "Service",
    turnaround: "Turnaround",
    daysValue: "{count} days",
    roundsFallback: "2 rounds",
    includedEyebrow: "What's included",
    includedTitle: "Everything in the box",
    includedLede:
      "Every package for this service includes the following deliverables.",
    packages: "Packages",
    packagesTitle: "Choose your package",
    packagesLede:
      "Fixed prices, fixed scope. Pick the one that fits, or send a brief and we'll quote something custom.",
    mostPopular: "Most popular",
    fixedPrice: "Fixed price, excluding applicable taxes",
    orderPackage: "Order this package",
    orderThis: "Order This Service",
    orderTitle: "Tell me about the {title} project.",
    orderLede:
      "The more you share, the more accurate the quote. Nothing here is a commitment. We reply with questions, a timeline, and a fixed price.",
    price: "Price",
    delivery: "Delivery",
    revisions: "Revisions",
    round: "round",
    rounds: "rounds",
    features: "What's included",
    faq: "FAQ",
    faqTitle: "Common questions",
    faqItems: [
      {
        question: "What do I need to have ready?",
        answer:
          "A theme, rough sketches or references, what the artwork is for, your budget, and any size or style requirements you already know. Rough notes are fine.",
      },
      {
        question: "Can I use the artwork commercially?",
        answer:
          "We clarify commercial-use rights before work starts, so you know what can be printed, sold or shared. The exact terms depend on the package or written agreement.",
      },
      {
        question: "What happens if I need changes after delivery?",
        answer:
          "The revision rounds in your package cover the delivery stage. Additional revisions are quoted separately and never start without your approval.",
      },
      {
        question: "How does payment work?",
        answer:
          "Fixed price per package. Once you approve the scope we send payment details, and work begins when payment is confirmed.",
      },
      {
        question: "What files do I receive?",
        answer:
          "We confirm the file format and final delivery requirements. Source artwork and print-ready versions are provided when agreed.",
      },
      {
        question: "Can you help choose the right format?",
        answer:
          "Yes. We can review the output type, size, colour and artwork scale before we start.",
      },
    ],
    contactTitle: "Ready to start?",
    contactLede:
      "Send the brief. We'll reply with questions, a timeline, and a fixed price.",
  },
  about: {
    eyebrow: "About ngantuqan",
    metaDescription:
      "ngantuqan is an independent illustrator creating original artwork.",
    title: "An independent illustrator.",
    lede1: "ngantuqan works with businesses, creators and organisations that need original artwork.",
    lede2:
      "We believe good results come from a clear brief, an open process and a complete handover.",
    visionEyebrow: "Vision",
    vision: "Original artwork that gives a brand a distinctive visual voice.",
    missionEyebrow: "Mission",
    mission:
      "To create original illustration, explain the design decisions, and hand over files that are ready to use.",
    philosophyEyebrow: "Principles",
    philosophyTitle: "Our four working principles",
    philosophy: [
      {
        title: "The brief is the reference",
        body: "Output type, format, budget and deadline shape the artwork, so we discuss them from the start.",
      },
      {
        title: "Decisions are explained",
        body: "You deserve to understand the reasoning behind each design choice, so you can stand behind it yourself.",
      },
      {
        title: "A complete handover",
        body: "We hand over final files, notes and a short walkthrough so you can use the work without obstacles.",
      },
      {
        title: "Capacity kept in check",
        body: "We take on as many projects as we can do well, so quality and schedule stay on track.",
      },
    ],
    workflowEyebrow: "Workflow",
    workflowTitle: "How a project runs",
    workflow: [
      {
        title: "Discuss",
        body: "A short call and a written brief. We ask which product the artwork is for, who will see it, and what feeling you want it to create.",
      },
      {
        title: "Agree",
        body: "A fixed price, a list of deliverables and a delivery date are agreed before work starts.",
      },
      {
        title: "Create",
        body: "One direction, developed properly and shown in the context where it will be used.",
      },
      {
        title: "Revise",
        body: "Structured revision rounds against the brief, with an explanation for each change.",
      },
      {
        title: "Hand over",
        body: "Final files and usage notes are handed over so your team can start using them right away.",
      },
    ],
    closingTitle: "Have a project in mind?",
    closingLede:
      "Send your brief or first idea. We'll reply with questions, a scope and a price.",
    closingButton: "Start a project",
    closingAlt: "Original illustration artwork in the ngantuqan palette",
  },
  contact: {
    eyebrow: "Contact",
    metaDescription:
      "Contact ngantuqan to discuss a project, collaboration or an order.",
    title: "Tell us what you need.",
    lede:
      "A full brief, a first idea or just a few references can all be a starting point. We'll reply with follow-up questions and an honest cost estimate.",
    email: "Email",
    responseTime: "Response time",
    responseValue: "Two working days",
    goodToInclude: "Good to include",
    goodToIncludeBody:
      "What you want made, who it's for, when you need it, and a rough budget.",
    packageTitle: "Prefer to pick a package straight away?",
    packageBody:
      "Every service has a fixed price and clear turnaround. Pick the one that fits and skip the scoping discussion.",
    packageLink: "Browse services",
    templateTitle: "Not ready to write a brief?",
    templateBody:
      "Take a look at the shop to get a feel for how we work.",
    templateLink: "Visit the shop",
    receivedTitle: "Message received",
    reference: "Your reference is {reference}",
    couldNotSend: "We could not send that",
    fullName: "Full name",
    emailAddress: "Email address",
    companyBrand: "Company / brand name",
    inquiryType: "Inquiry type",
    subject: "Subject",
    message: "Message",
    messageMax: "{count} max",
    messageHint:
      "Tell us about the project, the timeline, and what success looks like.",
    send: "Send message",
    sending: "Sending...",
    replyWithin: "We reply within two working days.",
    inquiryTypeLabels: {
      GENERAL: "General inquiry",
      ILLUSTRATION: "Illustration project",
      LOGO: "Original artwork",
      CUSTOM: "Custom illustration",
      OTHER: "Other",
    },
    validation: {
      nameRequired: "Please enter your full name.",
      nameTooLong: "That name is too long.",
      emailRequired: "Please enter your email address.",
      emailInvalid: "Please enter a valid email address.",
      companyTooLong: "That company name is too long.",
      inquiryTypeRequired: "Please choose an inquiry type.",
      subjectRequired: "Please add a short subject.",
      subjectTooLong: "That subject is too long.",
      messageRequired: "Please tell us a little more. At least 20 characters.",
      messageTooLong: "That message is too long.",
    },
  },
  order: {
    briefReceived: "Brief received",
    thanks: "Thanks. Your brief is with us.",
    lede:
      "We read every brief ourselves. You will hear back within two working days with questions, a timeline, and a fixed price.",
    reference: "Reference",
    submitted: "Brief submitted",
    backToHome: "Back to home",
    couldNotSend: "We could not send that",
    websiteLabel: "Website",
    aboutYou: "About you",
    theProject: "The project",
    serviceLabel: "Service",
    requiredDeliverables: "Required deliverables",
    projectDescriptionHint:
      "Project type, theme, deliverables, artwork size, format, references. Rough is fine.",
    targetAudienceLabel: "Target audience",
    targetAudiencePlaceholder: "e.g., fans, team members, or customers",
    designReferences: "Design references",
    designReferencesHint: "Links, images, brands, or artwork whose feel you like.",
    preferredColors: "Preferred colors",
    preferredColorsHint:
      "Palette, mood, or colors to avoid.",
    budget: "Budget (IDR)",
    optional: "Optional",
    deadline: "Deadline",
    referenceFile: "Reference file",
    removeFile: "Remove the attached file",
    backToService: "Back to {service}",
    pageTitle: "Order {service}",
    notFound: "Order not found",
    projectBrief: "Project brief",
    noPaymentYet: "No payment yet",
    differentService: "Need a different service?",
    packagePriceNote:
      "Picking a package fixes the price. Leaving it open means we send you a quote first.",
    fileSizeNote:
      "Up to {size}. Kept in private storage and only visible to the studio.",
    form: {
      name: "Your name",
      email: "Email",
      company: "Company",
      companyHint: "Optional. Helps us understand the context.",
      package: "Package",
      packageUnsure: "Not sure yet, quote me",
      projectDescription: "What are you making?",
      projectDescriptionHint:
        "Project type, theme, deliverables, artwork size, format, references. Rough is fine.",
      targetAudience: "Who is it for?",
      targetAudienceHint: "Who will use it, and what do they need to do.",
      deliverables: "Anything else?",
      deliverablesHint:
        "Anything beyond the package scope: extra formats, extra sizes, extra pages.",
      attachments: "Attachments",
      attachmentsHint: "Optional: a mood board, references, or a brief document.",
      noPayment: "No payment yet. We reply with a quote first.",
      send: "Send the brief",
      sending: "Sending...",
    },
  },
  checkout: {
    title: "Checkout",
    metaDescription: "Review your cart and place the order.",
    eyebrow: "Checkout",
    heading: "Almost yours.",
    lede: "No account, no card form. We take your order, you get the payment details by email, and the files unlock as soon as the payment is confirmed.",
    emptyTitle: "Your cart is empty",
    emptyBody: "Browse the shop and add a template to get started.",
    browseShop: "Browse the shop",
    orderSummary: "Order summary",
    yourDetails: "Your details",
    detailsLede: "We send the download link to this address. No account needed.",
    couldNotPlace: "We could not place the order",
    removeOne: "Remove one {title}",
    addOne: "Add one {title}",
    removeItem: "Remove {title} from the cart",
    subtotal: "Subtotal",
    total: "Total",
    remove: "Remove",
    checkout: "Checkout",
    transferNote:
      "The final total is confirmed when the order is placed, and payment is by bank transfer. We verify it manually.",
    name: "Your name",
    email: "Email",
    submit: "Place order",
    placing: "Placing order...",
    errors: "Something went wrong",
  },
  orderConfirmation: {
    ready: "Your files are ready.",
    waiting: "We are waiting on the payment.",
    readyLede:
      "Download them below. Every link is signed and expires after two minutes, so ask for a fresh one whenever you need it.",
    waitingLede:
      "We have your order. The payment details are below, and we confirm the payment by hand, usually within one working day.",
    orderNumber: "Order number",
    reference: "Reference",
    download: "Download",
    nextSteps: "What happens next",
  },
  orderAccess: {
    title: "Find your order",
    body: "Enter your order number and the email address you used. There is no account to log into. That pair is what proves the order is yours.",
    orderNumber: "Order number",
    email: "Email",
    submit: "Find my order",
    finding: "Looking...",
  },
  actions: {
    checkFields: "Please check the highlighted fields.",
    checkFieldsRetry: "Please check the highlighted fields and try again.",
    contactNoDatabase:
      "The contact form is not connected to a database yet. Please email us directly and we will get back to you.",
    contactSaveFailed:
      "Something went wrong on our side and your message was not saved. Please email us directly and we will get back to you.",
    contactReceived:
      "Thanks. Your message is in. We'll reply within two working days.",
    contactSavedNoEmail:
      "Thanks. Your message has been saved. Email notifications are not configured yet, but we've received your enquiry.",
    orderNoDatabase:
      "The order form is not connected to a database yet. Please email us directly and we will get back to you.",
    orderBriefReceived:
      "Thanks. Your brief is with us. We will reply within two working days.",
    orderSaveFailed:
      "Something went wrong on our side and your brief was not saved. Please email us directly and we will get back to you.",
    serviceUnavailable:
      "That service is no longer available. Please pick another one.",
    packageUnavailable:
      "That package is no longer available. Please pick another one.",
    checkoutNoDatabase:
      "Checkout is not connected to a database yet. Please email us and we will send the files with your invoice.",
    cartUnreadable: "Your cart could not be read. Please add the products again.",
    orderNotFound: "That order could not be found.",
    orderNotPlaced:
      "We could not place the order. Please email us and we will sort it out for you.",
    orderCannotBePaid:
      "This order cannot be paid online. Please email us and we will send you a way to pay.",
    orderPairNotFound:
      "We could not find an order with that number and email address. Check both, or email us and we will look it up.",
    requestUnreadable: "That request could not be read.",
    accessExpired:
      "Your access to this order has expired. Enter your order number and email again.",
    notPaid: "This order has not been paid yet.",
    downloadUnavailable: "That download is not available.",
  },
  rateLimit: {
    contact:
      "You have sent a few messages already. Please wait a moment before sending another",
    orderBrief:
      "You have sent a few briefs already. Please wait a moment before sending another",
    checkout:
      "You have placed a few orders from this connection. Please wait a moment before placing another",
    orderLookup:
      "That is a few too many attempts. Please wait a moment before trying again",
    download:
      "That is a few too many download requests. Please wait a moment before trying again",
    retryInOne:
      "Please try again in about {minutes} minute, or email us and we will pick it up right away.",
    retryInMany:
      "Please try again in about {minutes} minutes, or email us and we will pick it up right away.",
  },
  legal: {
    eyebrow: "Legal",
    privacyTitle: "Privacy Policy",
    termsTitle: "Terms & Conditions",
    refundTitle: "Refund Policy",
    licenseTitle: "Digital Product License",
    privacyMetaDescription:
      "How ngantuqan collects, uses, and protects the information you share through this website.",
    termsMetaDescription:
      "The terms that apply when you use the ngantuqan website, commission original illustration, or buy products.",
    refundMetaDescription:
      "The refund policy for products from ngantuqan, and how refunds work on commissioned illustration work.",
    licenseMetaDescription:
      "The license that applies to digital products purchased from ngantuqan. Commissioned artwork uses separate written terms.",
  },
  availability: {
    maintenanceLabel: "Maintenance",
    maintenanceNote: "This page refreshes on its own once the update is done.",
    unavailableTitle: "This page is paused",
    unavailableBody:
      "The studio has turned this page off for now. The rest of the site is still open.",
    backHome: "Back to home",
  },
  errors: {
    oops: "Oops",
    digest: "Reference: {digest}",
    notFoundTitle: "We couldn't find that page",
    notFoundBody:
      "The link may be out of date, or the page may have moved. Here are the places worth going.",
    notFoundHome: "Back to home",
    notFoundWork: "See our work",
    serverErrorHeading: "Something went wrong on our side",
    serverErrorBody:
      "The page failed to load. Trying again usually sorts it. If it keeps happening, email us and we'll fix it.",
    tryAgain: "Try again",
    goHome: "Go to the home page",
    suggestedPages: "Suggested pages",
  },
};

/**
 * The shape of a dictionary.
 *
 * The Indonesian dictionary has to provide every key in this one, so a
 * missing or renamed string is a build error rather than an English
 * sentence in the middle of an Indonesian page.
 */
export type Dictionary = typeof en;
