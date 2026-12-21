export const FORM_COPY = {
  fullName: "Full Name",
  fullNamePlaceholder: "Jane Sharma",
  email: "Email Address",
  emailPlaceholder: "you@example.com",
  phone: "Phone Number",
  phonePlaceholder: "09851007207",
  interest: "Facility Interest",
  interestAll: "All facilities (full tour)",
  message: "Message / Special Requests",
  messagePlaceholder: "Preferred visit date, goals, or questions…",
  submit: "Reservation Request",
  submitting: "Sending…",
  required: "Required",
  optional: "Optional",
  successTitle: "Message sent",
  successBody:
    "Thank you — your enquiry has been sent to the Bhaktapur Wellness team.",
  sendAnother: "Send another request",
  errors: {
    name: "Please enter your full name.",
    email: "Please enter a valid email address.",
    phone: "Please enter a valid phone number (at least 10 digits).",
    message: "Message must be at least 3 characters.",
    send: "We could not send your message. Please try again shortly.",
  },
} as const;

export const VALIDATION_COPY = FORM_COPY.errors;

export const EMPTY_STATE_COPY = {
  galleryNone: "No photos in this collection yet.",
  galleryNoneHint: "Try another category.",
  galleryPageNone: "No photos to show yet.",
  galleryPageNoneHint: "New photos are on the way — check back soon.",
  facilitiesNone: "No facilities found.",
  careersNone: "No open positions right now.",
  careersNoneHint:
    "There are no vacancies at the moment. Check back soon — or send us your details and we'll keep you in mind for future roles.",
  offersNone: "No active offers right now.",
  offersNoneHint:
    "There are no special offers running at the moment. Check back soon, or contact us to ask about current package deals.",
} as const;

export const CONFIRM_COPY = {
  closeDialog: "Close dialog",
  prevImage: "Previous image",
  nextImage: "Next image",
} as const;
