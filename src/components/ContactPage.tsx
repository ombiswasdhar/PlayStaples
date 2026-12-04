import React, { useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { useThemeConfig } from '../config/ThemeContext';
import { MarqueeTicker } from './MarqueeTicker';

interface ContactPageProps {
  onBackHome: () => void;
  onOpenShopAll: () => void;
}

/**
 * Minimal editorial Contact Us page adapted into the PlayStaples typography,
 * underline rules, and palette, with editable Shopify template fields.
 */
export const ContactPage: React.FC<ContactPageProps> = ({
  onBackHome,
  onOpenShopAll,
}) => {
  const { contactPage } = useThemeConfig();
  const inquiryOptions = contactPage.serviceOptions;
  const defaultTopic = inquiryOptions[0] ?? 'Order support';

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [topic, setTopic] = useState<string>(defaultTopic);
  const [email, setEmail] = useState('');
  const [subscribe, setSubscribe] = useState(false);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firstName.trim()) {
      setValidationError('Please enter your first name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setValidationError('Please enter a valid email address.');
      return;
    }
    setValidationError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFirstName('');
    setLastName('');
    setTopic(defaultTopic);
    setEmail('');
    setSubscribe(false);
    setMessage('');
    setValidationError(null);
    setSubmitted(false);
  };

  const mailtoHref = `mailto:${contactPage.email}?subject=${encodeURIComponent(
    `${topic} from ${[firstName, lastName].filter(Boolean).join(' ') || 'Visitor'}`,
  )}&body=${encodeURIComponent(
    `${message.trim()}\n\nReply email: ${email.trim()}${
      subscribe ? '\nNewsletter opt-in: Yes' : ''
    }`,
  )}`;

  return (
    <div data-nav-surface="light" className="w-full bg-white text-black">
      {/* Light top clearance beneath sticky Navbar */}
      <div data-nav-surface="light" className="h-[64px] w-full bg-white" />

      <section
        aria-label="Contact us"
        className="w-full bg-white border-t border-black"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-6 sm:pt-9 pb-20 sm:pb-28">
          {/* Quiet top utility navigation row */}
          <div className="flex items-center justify-between gap-4 pb-6 sm:pb-10">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 font-rajdhani font-semibold text-xs sm:text-sm uppercase tracking-[1.6px] text-black hover:text-[#ff5159] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to home</span>
            </button>

            <button
              type="button"
              onClick={onOpenShopAll}
              className="font-rajdhani font-semibold text-xs sm:text-sm uppercase tracking-[1.6px] text-black underline underline-offset-4 hover:text-[#ff5159] transition-colors cursor-pointer"
            >
              Shop all
            </button>
          </div>

          {/* Oversized Full-Width Display Headline */}
          <h1 className="font-noka font-bold text-[clamp(3.1rem,13.4vw,11.75rem)] leading-[0.9] tracking-[-0.045em] text-[#ff5159] select-none">
            {contactPage.title}
          </h1>

          {/* 2-Column Asymmetric Split: Left Studio Metadata / Right Underline Form */}
          <div className="mt-10 sm:mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Studio Info Column */}
            <aside className="lg:col-span-5 font-outfit text-[15px] leading-[1.6] text-black space-y-6">
              <div>
                <p className="font-medium text-black">{contactPage.location}</p>
                <p className="text-black/65">{contactPage.year}</p>
              </div>

              <div>
                <p className="font-medium text-black">
                  {contactPage.hoursHeading}
                </p>
                <p className="text-black/80">{contactPage.hoursDays}</p>
                <p className="text-black/80">{contactPage.hoursTime}</p>
              </div>

              <div className="pt-1 flex flex-col items-start gap-1">
                <a
                  href={`mailto:${contactPage.email}`}
                  className="text-black underline underline-offset-4 hover:text-[#ff5159] transition-colors"
                >
                  {contactPage.email}
                </a>
                <a
                  href={`tel:${contactPage.phone.replace(/\s+/g, '')}`}
                  className="text-black/80 hover:text-black underline underline-offset-4 transition-colors"
                >
                  {contactPage.phone}
                </a>
              </div>
            </aside>

            {/* Right Clean Underline Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="border border-black bg-white p-6 sm:p-8 space-y-5">
                  <div className="space-y-2">
                    <p className="font-barlow font-bold text-xs tracking-[2px] uppercase text-[#7a7a6e]">
                      Note Recorded
                    </p>
                    <h2 className="font-barlow font-black text-3xl sm:text-4xl uppercase text-black leading-none">
                      Thanks, {firstName.trim()}.
                    </h2>
                    <p className="font-outfit text-sm sm:text-base text-black/80 leading-relaxed pt-1">
                      We captured your {topic.toLowerCase()} note for{' '}
                      <span className="text-black font-medium">{email.trim()}</span>.
                      Our Mumbai studio replies Monday to Friday, 10 AM to 6 PM
                      IST.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="px-6 py-3 bg-black text-white border border-black font-rajdhani font-bold text-xs sm:text-sm uppercase tracking-[1.6px] hover:bg-[#ff5159] hover:border-[#ff5159] hover:text-white transition-colors"
                    >
                      Open in email app
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-3 bg-white text-black border border-black font-rajdhani font-bold text-xs sm:text-sm uppercase tracking-[1.6px] hover:bg-[#ff5159] hover:border-[#ff5159] hover:text-white transition-colors cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-7 sm:space-y-8 font-outfit text-black"
                >
                  {/* Name (required): Two equal underline inputs */}
                  <div>
                    <p className="text-sm font-medium text-black">
                      Name <span className="font-normal text-black/65">(required)</span>
                    </p>
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                      <label className="block">
                        <span className="block text-[13px] text-black/80">
                          First Name
                        </span>
                        <input
                          type="text"
                          required
                          autoComplete="given-name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="mt-1.5 w-full rounded-none border-0 border-b border-black/75 focus:border-black bg-transparent py-1.5 text-[15px] text-black focus:outline-none transition-colors"
                        />
                      </label>

                      <label className="block">
                        <span className="block text-[13px] text-black/80">
                          Last Name
                        </span>
                        <input
                          type="text"
                          autoComplete="family-name"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className="mt-1.5 w-full rounded-none border-0 border-b border-black/75 focus:border-black bg-transparent py-1.5 text-[15px] text-black focus:outline-none transition-colors"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Topic / Inquiry Underline Select */}
                  <div>
                    <label htmlFor="contact-topic" className="block text-sm font-medium text-black">
                      Inquiry
                    </label>
                    <div className="relative mt-1.5">
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full appearance-none rounded-none border-0 border-b border-black/75 focus:border-black bg-transparent py-2 pr-8 text-[15px] text-black focus:outline-none cursor-pointer transition-colors"
                      >
                        {inquiryOptions.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-black/80"
                      />
                    </div>
                  </div>

                  {/* Email (required) + Newsletter Opt-in Circle Toggle */}
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-black">
                      Email <span className="font-normal text-black/65">(required)</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-none border-0 border-b border-black/75 focus:border-black bg-transparent py-1.5 text-[15px] text-black focus:outline-none transition-colors"
                    />

                    <label className="mt-3.5 inline-flex items-center gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={subscribe}
                        onChange={(e) => setSubscribe(e.target.checked)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`size-3.5 rounded-full border border-black flex items-center justify-center transition-colors ${
                          subscribe ? 'bg-black' : 'bg-white'
                        }`}
                      >
                        {subscribe && (
                          <span className="size-1.5 rounded-full bg-[#ffde17]" />
                        )}
                      </span>
                      <span className="text-xs sm:text-[13px] text-black/80">
                        Sign up for news and updates
                      </span>
                    </label>
                  </div>

                  {/* Message / Inquiry Details Underline Field */}
                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-black">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full resize-y rounded-none border-0 border-b border-black/75 focus:border-black bg-transparent py-1.5 text-[15px] text-black focus:outline-none transition-colors"
                    />
                  </div>

                  {validationError && (
                    <p className="text-sm font-medium text-[#ff5159]">
                      {validationError}
                    </p>
                  )}

                  {/* Flat 1px Bordered Submit Button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      className="px-8 py-3 bg-black text-white border border-black font-rajdhani font-bold text-sm uppercase tracking-[1.6px] hover:bg-[#ff5159] hover:border-[#ff5159] hover:text-white transition-colors cursor-pointer"
                    >
                      {contactPage.submitLabel}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Red Marquee Ticker above Footer */}
      <MarqueeTicker variant="red" className="-mt-[1px] -mb-[1px]" />
    </div>
  );
};
