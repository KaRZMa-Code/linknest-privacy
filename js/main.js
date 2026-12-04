/*
  The LinkNest site needs no JavaScript to work.

  Every page is static HTML and CSS: navigation is plain links, the layout is
  responsive through CSS alone, and both privacy policies are fully readable
  with scripting disabled. What follows is progressive enhancement only.

  There is deliberately no analytics, no tracking, no cookies, and nothing
  loaded from a third party, which is the same commitment the privacy policy
  makes about the app itself.
*/

// Keeps the footer year from going stale. The HTML carries a real year as its
// fallback, so a reader with JavaScript disabled still sees a sensible date.
document.querySelectorAll('[data-current-year]').forEach(function (element) {
  element.textContent = String(new Date().getFullYear());
});

// A policy's contents start folded, so a phone reaches the text at once; on a
// wide screen, where they sit in their own column, they start open. Without
// JavaScript they stay folded and open with a tap.
if (window.matchMedia && window.matchMedia('(min-width: 980px)').matches) {
  document.querySelectorAll('.toc details').forEach(function (details) {
    details.open = true;
  });
}
