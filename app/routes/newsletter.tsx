import ChapterTitle from "~/components/ChapterTitle";
import Footer from "~/components/Footer";
import { ChapterContext } from "~/chapterContext";
import {
  NEWSLETTER_FORM_ACTION,
  NEWSLETTER_HONEYPOT,
  NEWSLETTER_TAG,
} from "~/data/newsletter";
import { pageMetaTags } from "~/utils";
import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () =>
  pageMetaTags({
    title: "Newsletter: Data by Design",
    description:
      "Sign up for updates on Data by Design, by Lauren Klein (MIT Press, 2026): book events, new work on the site, and project news.",
    path: "/newsletter",
    image: "/images/bookcover.webp",
  });

export default function NewsletterPage() {
  return (
    <div className="bg-offwhite">
      <ChapterContext.Provider
        value={{
          backgroundColor: "changePrimary",
          accentColor: "changeSecondary",
          footnoteTextColor: "changePrimary",
          primaryTextColor: "white",
          footnotes: [],
        }}
      >
        <ChapterTitle
          title="Newsletter"
          subtitle="Sign up for project updates"
        />
        <main id="main-content" className="pb-24 md:pb-36">
          {/* ChapterTitle's margins, as on /events, so the form lines up under
              the title rather than in a centered box of its own. */}
          <div className="px-6 md:pl-16 lg:pl-48 md:pr-12 lg:pr-16 pt-8 md:pt-12">
            <div className="max-w-xl">
              <p className="text-lg leading-relaxed">
                Hear about book talks and events, new work on the site, and news
                from the <cite>Data by Design</cite> project, sent to your inbox.
              </p>
              {/* Posts straight to Mailchimp, the same list as the footer
                  form, and Mailchimp shows its own confirmation page. */}
              <form
                className="mt-10"
                action={NEWSLETTER_FORM_ACTION}
                method="post"
                target="_self"
              >
                <label
                  htmlFor="newsletter-email"
                  className="block font-power font-bold uppercase tracking-[0.15em] text-sm pb-3"
                >
                  Email address
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="newsletter-email"
                    type="email"
                    name="EMAIL"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    className="flex-1 min-w-0 bg-transparent border border-black px-4 py-3 text-lg placeholder-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-changePrimary"
                  />
                  <button
                    type="submit"
                    className="font-power uppercase tracking-wide text-base md:text-lg px-6 py-3 border border-black bg-black text-white transition-colors hover:bg-changePrimary hover:border-changePrimary focus:outline-none focus-visible:ring-2 focus-visible:ring-changePrimary focus-visible:ring-offset-2"
                  >
                    Sign up
                  </button>
                </div>
                <input type="hidden" name="tags" value={NEWSLETTER_TAG} />
                {/* Mailchimp's bot trap. Real people never see or fill it in;
                    don't remove it, or bot sign-ups get through. */}
                <div aria-hidden="true" className="sr-only">
                  <input
                    type="text"
                    name={NEWSLETTER_HONEYPOT}
                    tabIndex={-1}
                    value=""
                    readOnly
                  />
                </div>
              </form>
              <p className="mt-6 text-sm text-black/60">
                You can unsubscribe at any time from the link in any email.
              </p>
            </div>
          </div>
        </main>
        <Footer />
      </ChapterContext.Provider>
    </div>
  );
}
