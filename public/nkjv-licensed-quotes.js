// Limited NKJV quotation inventory. Add only exact text authorized for TOL's use.
// Do not place API credentials here; this module is public.
export const NKJV_COPYRIGHT = 'Scripture taken from the New King James Version®. Copyright © 1982 by Thomas Nelson. Used by permission. All rights reserved.';
export const nkjvQuotes = Object.freeze({
  "John 15:13": "Greater love has no one than this, than to lay down one's life for his friends.",
  "Philippians 4:8": "Finally, brethren, whatever things are true, whatever things are noble, whatever things are just, whatever things are pure, whatever things are lovely, whatever things are of good report, if there is any virtue and if there is anything praiseworthy—meditate on these things."
});
export function nkjvQuote(reference) {
  const key=String(reference||'').trim().replace(/[–—]/g,'-').replace(/\s*-\s*/g,'-').replace(/\s+/g,' ');
  return Object.hasOwn(nkjvQuotes,key)?nkjvQuotes[key]:null;
}
