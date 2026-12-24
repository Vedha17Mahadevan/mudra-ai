import React from 'react';
import { Globe } from 'lucide-react';
import { HeritageBackground, LotusDecoration } from './HeritageDecorations';

export const socialLinks = {
  instagram: 'https://www.instagram.com/vedha_17_mahadevan/',
  portfolio: 'https://vedhawdportfolio.netlify.app/',
  linkedin: 'https://www.linkedin.com/in/vedha-mahadevan/',
  medium: 'https://medium.com/@vedha2327',
  facebook: 'https://www.facebook.com/meera.vedha.2025',
  cultEngineersWebsite: '',
  cultEngineersYouTube: 'https://www.youtube.com/@CultEngineers',
};

function InstagramIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.1 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8Z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function MediumIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42ZM24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12Z" />
    </svg>
  );
}

function FacebookIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  );
}

function YouTubeIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  );
}

const ROW_1_PROFILES = [
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { key: 'portfolio', label: 'Portfolio', Icon: Globe },
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedInIcon },
];

const ROW_2_PROFILES = [
  { key: 'medium', label: 'Medium', Icon: MediumIcon },
  { key: 'facebook', label: 'Facebook', Icon: FacebookIcon },
];

function SocialItem({ url, label, Icon }) {
  const content = (
    <>
      <Icon className="h-3.5 w-3.5 shrink-0 text-[#C5A15A]" aria-hidden="true" />
      <span>{label}</span>
    </>
  );

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-[11px] text-[#FFF5E4]/85 transition-colors hover:text-[#C5A15A]"
      >
        {content}
      </a>
    );
  }

  return (
    <span
      title={`${label} (URL coming soon)`}
      className="inline-flex items-center gap-1.5 text-[11px] text-[#FFF5E4]/55"
    >
      {content}
    </span>
  );
}

export default function HeritageFooter({ onNavigate }) {
  const go = (page) => {
    if (onNavigate) onNavigate(page);
  };

  return (
    <footer className="w-full border-t border-[#C5A15A]/45">
      <HeritageBackground variant="burgundy">
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-7 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[28fr_16fr_22fr_34fr]">
            {/* COLUMN 1: MUDRA (35%) */}
            <div>
              <div className="flex items-center">
                <img
                  src="/images/logo side.png"
                  alt="Mudra"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#FFF5E4]/80">
                Celebrating Indian classical dance through cultural knowledge and technology.
              </p>
            </div>

            {/* COLUMN 2: EXPLORE (18%) */}
            <div>
              <h3 className="font-serif text-base font-semibold text-[#C5A15A]">Explore</h3>
              <ul className="mt-2 space-y-1.5 text-xs text-[#FFF5E4]/85">
                <li>
                  <button type="button" onClick={() => go('home')} className="hover:text-[#C5A15A]">
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('dance-forms')}
                    className="hover:text-[#C5A15A]"
                  >
                    Dance Forms
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('explore-mudras')}
                    className="hover:text-[#C5A15A]"
                  >
                    Explore Mudras
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('identify')}
                    className="hover:text-[#C5A15A]"
                  >
                    Identify a Mudra
                  </button>
                </li>
              </ul>
            </div>

            {/* COLUMN 3: SUPPORT & INFORMATION */}
            <div>
              <h3 className="font-serif text-base font-semibold text-[#C5A15A]">
                Support &amp; Information
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs text-[#FFF5E4]/85">
                <li>
                  <button type="button" onClick={() => go('how-to-use')} className="hover:text-[#C5A15A]">
                    How to Use MUDRA AI
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('about')} className="hover:text-[#C5A15A]">
                    About MUDRA AI
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('privacy-policy')} className="hover:text-[#C5A15A]">
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('ai-models-sources')} className="hover:text-[#C5A15A]">
                    Technology &amp; Sources
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('how-to-use');
                      setTimeout(() => {
                        document.getElementById('faqs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 220);
                    }}
                    className="hover:text-[#C5A15A]"
                  >
                    FAQs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('contact')}
                    className="hover:text-[#C5A15A]"
                  >
                    Contact / Feedback
                  </button>
                </li>
              </ul>
            </div>

            {/* COLUMN 4: THE CREATOR & CONTACT */}
            <div id="footer-contact" className="scroll-mt-24 lg:pl-4">
              <h3 className="font-serif text-base font-semibold text-[#C5A15A]">The Creator</h3>
              <p className="mt-2 font-display text-sm font-semibold tracking-wider text-[#FFF5E4]">
                Vedha Mahadevan
              </p>
              <p className="text-xs text-[#C5A15A]/95">
                Classical Dancer · Software Development Enthusiast
              </p>
              <p className="mt-0.5 text-[11px] italic text-[#FFF5E4]/75">
                Bridging Classical Arts &amp; Technology
              </p>

              {/* Personal Social Profiles: Single Horizontal Row on Desktop */}
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {[...ROW_1_PROFILES, ...ROW_2_PROFILES].map(({ key, label, Icon }) => (
                  <SocialItem key={key} url={socialLinks[key]} label={label} Icon={Icon} />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-[#C5A15A]/35 pt-4 text-xs text-[#FFF5E4]/75 sm:flex-row">
            <p>© 2026 MUDRA AI. All rights reserved.</p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#FFF5E4]/80">
              <span>
                Also building with{' '}
                <strong className="font-semibold tracking-wide text-[#D9AE54]">
                  Cult Engineers
                </strong>
              </span>
              <span className="opacity-40">|</span>
              <SocialItem url={socialLinks.cultEngineersWebsite} label="Website" Icon={Globe} />
              <span className="opacity-40">|</span>
              <SocialItem
                url={socialLinks.cultEngineersYouTube}
                label="YouTube"
                Icon={YouTubeIcon}
              />
            </div>
          </div>
        </div>
      </HeritageBackground>
    </footer>
  );
}
