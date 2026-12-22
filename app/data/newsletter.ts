// The Mailchimp list behind every signup form on the site: the footer's and the
// /newsletter page's. Kept in one place so the two forms can't end up posting
// to different lists or tags.
export const NEWSLETTER_FORM_ACTION =
  "https://network.us21.list-manage.com/subscribe/post?u=7b24b85a700e666651850d816&id=c6313e8a41&f_id=003fa4e6f0";

// The Mailchimp tag applied to everyone who signs up through the site.
export const NEWSLETTER_TAG = "3021723";

// Mailchimp's bot trap: a field people never see, which a bot filling in every
// input will fill. Its name has to match the list's u and id, above.
export const NEWSLETTER_HONEYPOT = "b_7b24b85a700e666651850d816_c6313e8a41";
