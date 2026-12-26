/* Associate officer application, promoted on the home page while it is open.

   The link drops the /u/2/ and ?usp= parts of the URL Google hands out: /u/2/
   means "the third account signed in to this browser", which breaks for
   visitors with fewer accounts. */
export const OFFICER_APPLICATION_FORM =
  "https://docs.google.com/forms/d/e/1FAIpQLSdPaGe-JzO-KbDHqzZTyKFFbCkKqqi9UFugsGbpzD2W83J0iw/viewform";

/* The form's due date, with an explicit Pacific offset (-08:00 in winter).
   `at` hides the section, `label` is what the page shows: change them
   together. Null keeps the section off the site, so it can never be published
   without an end date. */
export const OFFICER_APPLICATION_DUE: { at: Date; label: string } | null = {
  // Only the day was given; end of day is assumed, so the label omits a time.
  at: new Date("2027-01-08T23:59:00-08:00"),
  label: "January 8",
};

export const isOfficerApplicationOpen = () =>
  OFFICER_APPLICATION_DUE !== null && new Date() < OFFICER_APPLICATION_DUE.at;
