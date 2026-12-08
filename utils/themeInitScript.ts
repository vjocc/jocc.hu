/**
 * The pre-paint theme/corners init script (docs/DEVIATIONS.md #2, Suzan msg 278/281/283),
 * pulled out as a plain constant -- imported verbatim by nuxt.config.ts (as the actual
 * inline <head> script) AND by test/theme.test.ts (to execute and assert on, instead of
 * a hand-copied duplicate that could silently drift from what's actually deployed).
 * Same `jocc-theme`/`jocc-corners` localStorage keys composables/useTheme.ts reads and
 * writes -- kept in sync by being the one place this logic is written, not by convention.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('jocc-theme'),c=localStorage.getItem('jocc-corners'),r=document.documentElement;if(t==='light'||t==='dark')r.setAttribute('data-theme',t);if(c==='soft'||c==='sharp')r.setAttribute('data-corners',c);if(t==='dark'){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#101113')}}catch(e){}})();`;
