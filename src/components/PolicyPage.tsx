import React from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  getPolicyDocument,
  POLICY_DOCUMENTS,
  type PolicySlug,
  type PolicyTextRun,
} from '../data/policies';
import { MarqueeTicker } from './MarqueeTicker';

interface PolicyPageProps {
  policySlug: PolicySlug | string | null;
  onSelectPolicy: (slug: PolicySlug) => void;
  onBackHome: () => void;
  onOpenShopAll: () => void;
}

const INTERNAL_POLICY_RE =
  /^https?:\/\/(?:www\.)?playstaples\.com\/policies\/([a-z0-9-]+)\/?$/i;

function renderRuns(
  runs: PolicyTextRun[],
  onSelectPolicy: (slug: PolicySlug) => void,
): React.ReactNode {
  return runs.map((run, idx) => {
    let content: React.ReactNode = run.text;

    if (run.bold) {
      content = (
        <strong key={`b-${idx}`} className="font-semibold text-black">
          {content}
        </strong>
      );
    }
    if (run.italic) {
      content = <em key={`i-${idx}`}>{content}</em>;
    }

    if (!run.href) {
      return <React.Fragment key={idx}>{content}</React.Fragment>;
    }

    const internalMatch = run.href.match(INTERNAL_POLICY_RE);
    if (internalMatch && internalMatch[1]) {
      const targetSlug = internalMatch[1].toLowerCase() as PolicySlug;
      return (
        <button
          key={idx}
          type="button"
          onClick={() => onSelectPolicy(targetSlug)}
          className="text-black underline underline-offset-4 hover:text-[#ff5159] transition-colors cursor-pointer text-left break-all"
        >
          {content}
        </button>
      );
    }

    const isExternalWeb = /^https?:\/\//i.test(run.href);
    return (
      <a
        key={idx}
        href={run.href}
        target={isExternalWeb ? '_blank' : undefined}
        rel={isExternalWeb ? 'noreferrer noopener' : undefined}
        className="text-black underline underline-offset-4 hover:text-[#ff5159] transition-colors break-words"
      >
        {content}
      </a>
    );
  });
}

/**
 * Policy reader page displaying official Play Staples legal and store policies
 * copied verbatim from playstaples.com.
 */
export const PolicyPage: React.FC<PolicyPageProps> = ({
  policySlug,
  onSelectPolicy,
  onBackHome,
  onOpenShopAll,
}) => {
  const activeDoc = getPolicyDocument(policySlug);

  return (
    <div data-nav-surface="light" className="w-full bg-white text-black">
      {/* Light top clearance beneath sticky Navbar */}
      <div data-nav-surface="light" className="h-[64px] w-full bg-white" />

      <section
        aria-label={activeDoc.title}
        className="w-full bg-white border-t border-black"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-6 sm:pt-9 pb-16 sm:pb-24">
          {/* Top utility navigation row */}
          <div className="flex items-center justify-between gap-4 pb-6 sm:pb-8">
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

          {/* Policy switcher tabs */}
          <div
            role="tablist"
            aria-label="Store policies"
            className="flex flex-wrap gap-2 pb-8 border-b border-black"
          >
            {POLICY_DOCUMENTS.map((doc) => {
              const isActive = doc.slug === activeDoc.slug;
              return (
                <button
                  key={doc.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectPolicy(doc.slug)}
                  className={`px-3.5 sm:px-4 py-2 border border-black font-barlow font-bold text-xs sm:text-[13px] tracking-[1.6px] uppercase transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#fbe353] text-black'
                      : 'bg-white text-black hover:bg-[#ff5159] hover:text-white'
                  }`}
                >
                  {doc.label}
                </button>
              );
            })}
          </div>

          {/* Policy Display Header */}
          <header className="pt-8 sm:pt-10 pb-8 border-b border-black/15">
            <p className="font-rajdhani font-semibold text-xs sm:text-sm uppercase tracking-[2.4px] text-[#7a7a6e] mb-2">
              Play Staples Store Policies
            </p>
            <h1 className="font-noka font-bold text-[clamp(2.2rem,6vw,4.75rem)] leading-[0.96] tracking-[-0.03em] text-black uppercase">
              {activeDoc.title}
            </h1>
          </header>

          {/* Verbatim Policy Body */}
          <article className="max-w-[920px] pt-8 space-y-4">
            {activeDoc.blocks.map((block, bIdx) => {
              if (block.type === 'heading') {
                return (
                  <h2
                    key={bIdx}
                    className="font-barlow font-black text-2xl sm:text-[28px] leading-[1.1] tracking-tight text-black uppercase pt-6 pb-2 border-b border-black/15"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.type === 'subheading') {
                return (
                  <h3
                    key={bIdx}
                    className="font-barlow font-bold text-lg sm:text-xl leading-[1.2] tracking-[0.4px] text-black uppercase pt-4"
                  >
                    {block.text}
                  </h3>
                );
              }
              if (block.type === 'list') {
                return (
                  <ul
                    key={bIdx}
                    className="list-disc pl-6 space-y-2.5 font-outfit text-[15px] sm:text-[16px] leading-[1.72] text-black/85"
                  >
                    {block.items.map((itemRuns, iIdx) => (
                      <li key={iIdx}>{renderRuns(itemRuns, onSelectPolicy)}</li>
                    ))}
                  </ul>
                );
              }
              if (block.type === 'table') {
                return (
                  <div
                    key={bIdx}
                    className="my-4 border border-black overflow-x-auto bg-white"
                  >
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-black bg-[#f4f4f1]">
                          {block.headers.map((header, hIdx) => (
                            <th
                              key={hIdx}
                              className={`px-4 py-3 font-barlow font-bold text-sm uppercase tracking-[1.2px] text-black ${
                                hIdx === 0 ? 'border-r border-black w-1/2' : 'w-1/2'
                              }`}
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="align-top">
                            {row.map((cellItems, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 font-outfit text-sm leading-[1.65] text-black/85 ${
                                  cIdx === 0 ? 'border-r border-black' : ''
                                }`}
                              >
                                <ul className="list-disc pl-4 space-y-1.5">
                                  {cellItems.map((cellText, ciIdx) => (
                                    <li key={ciIdx}>{cellText}</li>
                                  ))}
                                </ul>
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }
              return (
                <p
                  key={bIdx}
                  className="font-outfit text-[15px] sm:text-[16px] leading-[1.75] text-black/85"
                >
                  {renderRuns(block.runs, onSelectPolicy)}
                </p>
              );
            })}
          </article>
        </div>
      </section>

      <MarqueeTicker variant="red" className="-mb-[1px]" />
    </div>
  );
};
