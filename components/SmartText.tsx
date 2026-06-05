
import React, { useMemo } from 'react';
import { terms } from '../data';

interface SmartTextProps {
  text: string;
  onTermClick?: (termId: string) => void;
  currentTermId?: string;
}

const SmartText: React.FC<SmartTextProps> = ({ text, onTermClick, currentTermId }) => {
  const processedNodes = useMemo(() => {
    if (!text) return null;
    if (!onTermClick) return text;

    const keywordMap = new Map<string, string>();
    const allKeywords: string[] = [];

    terms.forEach(term => {
      if (term.id === currentTermId) return;

      // 1. Add Persian Title (Only if longer than 2 chars to avoid noise)
      const fa = term.titleFa.trim();
      if (fa.length > 2) {
        keywordMap.set(fa.toLowerCase(), term.id);
        allKeywords.push(fa);
      }

      // 2. Add English Title (Only if longer than 2 chars)
      const en = term.titleEn.trim();
      if (en.length > 2) {
        keywordMap.set(en.toLowerCase(), term.id);
        allKeywords.push(en);
      }

      // 3. Add Abbreviation (Strict check)
      if (term.abbreviation) {
        const abbr = term.abbreviation.trim();
        // Allow short abbreviations only if they are uppercase usually, but here we treat all case-insensitive.
        // To be safe, skip single letters.
        if (abbr.length > 1) {
            keywordMap.set(abbr.toLowerCase(), term.id);
            allKeywords.push(abbr);
        }
      }
    });

    // Sort by length DESCENDING to match "Design Pattern" before "Design"
    allKeywords.sort((a, b) => b.length - a.length);

    // Escape special regex chars
    const escapeRegExp = (string: string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    
    // Create the Master Pattern
    const pattern = allKeywords.map(k => escapeRegExp(k)).join('|');
    
    /**
     * REGEX EXPLANATION:
     * (^|\P{L})  -> Group 1: Matches start of string OR any non-letter character (space, punctuation, etc). \P{L} implies Unicode non-letter.
     * (${pattern}) -> Group 2: The keyword itself.
     * (?=\P{L}|$) -> Lookahead: Ensure what follows is a non-letter or end of string.
     * 'u' flag -> Enable Unicode matching
     * 'i' flag -> Case insensitive
     */
    const regex = new RegExp(`(^|\\P{L})(${pattern})(?=\\P{L}|$)`, 'gui');

    // The split with capturing groups works like: [pre-match, separator, keyword, separator, keyword, ..., post-match]
    // But our regex is tricky because it consumes the separator in Group 1.
    // Let's use a different approach: matchAll or replace logic manually.
    
    const elements: (string | React.ReactNode)[] = [];
    let cursor = 0;

    // We use replace just to iterate, we don't actually replace the string. 
    // Or better, matchAll.
    const matches = Array.from(text.matchAll(regex));

    if (matches.length === 0) return text;

    matches.forEach((m: RegExpMatchArray, idx) => {
        const fullMatch = m[0];
        const separator = m[1] || ''; // The non-letter char before the word (e.g. space)
        const keyword = m[2]; // The actual word
        const index = m.index!;

        // Text before this match
        if (index > cursor) {
            elements.push(text.substring(cursor, index));
        }

        // Add the separator as plain text (e.g. the space before the word)
        if (separator) {
            elements.push(separator);
        }

        const lowerKey = keyword.toLowerCase();
        const termId = keywordMap.get(lowerKey);

        if (termId) {
            elements.push(
                <span 
                    key={`${termId}-${idx}`}
                    onClick={(e) => {
                        e.stopPropagation();
                        onTermClick(termId);
                    }}
                    className="text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer decoration-2 decoration-blue-300 dark:decoration-blue-700 underline-offset-4 mx-0.5"
                    title="مشاهده مفهوم"
                >
                    {keyword}
                </span>
            );
        } else {
            // Should not happen based on logic, but fallback
            elements.push(keyword);
        }

        // Move cursor to end of the matched keyword in the original string
        // Note: m.index starts at the separator. 
        // fullMatch length = separator.length + keyword.length
        cursor = index + fullMatch.length;
    });

    // Add remaining text
    if (cursor < text.length) {
        elements.push(text.substring(cursor));
    }

    return elements;

  }, [text, onTermClick, currentTermId]);

  return <>{processedNodes}</>;
};

export default SmartText;
