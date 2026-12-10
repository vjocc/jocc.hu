/**
 * The pre-paint theme/style init script (docs/DEVIATIONS.md #2, Suzan msg 278/281/283,
 * carried over to data-style/data-theme per msg 294/T1), pulled out as a plain constant
 * -- imported verbatim by nuxt.config.ts (as the actual inline <head> script) AND by
 * test/theme.test.ts (to execute and assert on, instead of a hand-copied duplicate that
 * could silently drift from what's actually deployed).
 * Same `jocc-style`/`jocc-theme` localStorage keys composables/useTheme.ts reads and
 * writes -- kept in sync by being the one place this logic is written, not by convention.
 *
 * theme-color meta: T1 asks for the live --color-bg-default value "for all 6
 * combinations". A pre-paint script can't rely on getComputedStyle (the stylesheet may
 * not be parsed yet), so the 6 bg values are inlined here, copied verbatim from this
 * same file's own primitives/style blocks in assets/css/tokens.css (hybrid: slate-50/
 * slate-950, modern: warm-50/warm-950, brutalist: neutral-0/neutral-950) -- same
 * technique the old script used for its single hardcoded dark value, just a lookup
 * table instead of one constant now that there are 6 combinations instead of 2.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('jocc-style'),t=localStorage.getItem('jocc-theme'),r=document.documentElement;if(s==='hybrid'||s==='modern'||s==='brutalist')r.setAttribute('data-style',s);if(t==='light'||t==='dark')r.setAttribute('data-theme',t);var bg={hybrid:{light:'#f4f4f1',dark:'#0e0f11'},modern:{light:'#faf8f4',dark:'#141412'},brutalist:{light:'#ffffff',dark:'#0a0a0a'}};var curStyle=r.getAttribute('data-style')||'hybrid',curTheme=r.getAttribute('data-theme')||'light';var m=document.querySelector('meta[name="theme-color"]');if(m&&bg[curStyle])m.setAttribute('content',bg[curStyle][curTheme])}catch(e){}})();`;
