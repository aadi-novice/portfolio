const UPDATED = '5 December 2026';
const UPDATED_ISO = '2026-12-05';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function Privacy() {
  return (
    <>
      <header className="page-head">
        <div className="container">
          <h1>Privacy policy</h1>
          <p className="lead meta">
            Last updated <time dateTime={UPDATED_ISO}>{UPDATED}</time>
          </p>
        </div>
      </header>

      <section className="section--s" aria-label="Privacy policy">
        <div className="container">
          <div className="prose">
            <p>
              This policy covers ambade.me and tidebreak.ambade.me, run by Aditya Ambade. It says what
              information these sites and the services they use collect, and the choices you have.
              Questions go to <a className="link" href="mailto:aditya@ambade.me">aditya@ambade.me</a>.
            </p>

            <h2>Advertising and cookies</h2>
            <p>
              These sites show ads from Google AdSense. Third-party vendors, including Google, use
              cookies to serve ads based on your earlier visits to these sites and to other websites.
            </p>
            <p>
              Google’s use of advertising cookies lets it and its partners serve ads to you based on
              your visits to these sites and other sites on the internet. Cookies are small text files a
              website stores in your browser. Google may also use similar technologies, and it may
              collect your IP address, browser details and the pages you view to measure and limit ads
              and to prevent fraud.
            </p>
            <ul>
              <li>
                You can turn off personalised advertising in{' '}
                <a className="link" href="https://adssettings.google.com" {...ext}>Google’s Ads Settings</a>.
              </li>
              <li>
                You can opt out of some third-party vendors’ use of cookies for personalised advertising at{' '}
                <a className="link" href="https://www.aboutads.info/choices/" {...ext}>aboutads.info</a>
                {' '}and, in Europe,{' '}
                <a className="link" href="https://www.youronlinechoices.eu" {...ext}>youronlinechoices.eu</a>.
              </li>
              <li>
                Google explains how it uses information from sites that use its services in{' '}
                <a className="link" href="https://policies.google.com/technologies/partner-sites" {...ext}>
                  How Google uses information from sites or apps that use our services
                </a>.
              </li>
              <li>You can also block or delete cookies in your browser settings. Ads may then be less relevant.</li>
            </ul>
            <p>
              If you visit from the European Economic Area, the United Kingdom or Switzerland, you are
              asked for consent before personalised ads are shown, and you can change your choice later.
            </p>

            <h2>What these sites collect themselves</h2>
            <ul>
              <li>There are no accounts for visitors.</li>
              <li>
                tidebreak.ambade.me uses Cloudflare Web Analytics to count visits. It does not set
                cookies or use local storage, does not follow you across other sites, and reports only
                totals such as page views, referring sites, browser type and country.
              </li>
              <li>
                The contact form does not send anything to a server. It opens your own email app with
                the message filled in, and I receive only what you choose to send.
              </li>
              <li>
                Tidebreak stores a random seat token for each live game in your browser’s local storage,
                so a refresh keeps your seat, and a few flags for the current visit in session storage
                (for example, whether you have already seen an ad break). None of these are cookies, and
                none hold anything about who you are. Bot games run only in your browser.
              </li>
              <li>
                Live Tidebreak games pass through the game server, which keeps the game state for the
                length of the game. To limit abuse, it counts how many games each IP address starts in
                a day; those counts are cleared at the end of each UTC day. They are not used to
                identify you.
              </li>
            </ul>

            <h2>Services these sites rely on</h2>
            <p>Loading a page means your browser connects to these providers, which receive your IP address and browser details:</p>
            <ul>
              <li><strong>Cloudflare</strong> hosts both sites, keeps standard request logs for security and reliability, and provides Web Analytics on tidebreak.ambade.me.</li>
              <li><strong>Google Fonts</strong> serves the fonts on ambade.me.</li>
              <li><strong>Sanity</strong> serves the project and journal content on ambade.me.</li>
              <li><strong>Google AdSense</strong> serves ads, as described above.</li>
            </ul>
            <p>Each handles this information under its own privacy policy.</p>

            <h2>Children</h2>
            <p>These sites are not directed at children under 13, and I do not knowingly collect information from them.</p>

            <h2>Your rights</h2>
            <p>
              Depending on where you live, you may have the right to ask what information is held about
              you, and to have it corrected or deleted. I hold nothing about visitors beyond the emails
              you send me; write to{' '}
              <a className="link" href="mailto:aditya@ambade.me">aditya@ambade.me</a> and I will delete
              them on request. For information held by Google, Cloudflare or Sanity, use the controls
              those companies provide.
            </p>

            <h2>Changes</h2>
            <p>If this policy changes, the new version will be posted here with a new date.</p>
          </div>
        </div>
      </section>
    </>
  );
}
