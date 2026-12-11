// D-1 founding batch: edit these numbers in one place.
export const KIT_NAME = "D-1";
export const PRICE = "S$2,499";
export const EEG_ADDON = "S$500";
export const DEPOSIT = "S$199";
export const DEPOSIT_CENTS = 19900; // what Stripe charges, in cents (SGD)
export const BATCH_SIZE = 20;
// Units held outside the website (e.g. paid in person). Paid online deposits are counted
// from the database, so "left" = BATCH_SIZE - PRE_RESERVED - paid deposits.
export const PRE_RESERVED = 2; // two kits committed to people outside the website (Dec 2026)
export const CONTACT_EMAIL = "jackie@mindinterface.co";
