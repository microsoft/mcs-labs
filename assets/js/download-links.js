/* Save lab materials instead of opening them.

   Labs link the files learners need (`assets/rfp-response.zip?raw=true`,
   `assets/01-westbrook-permitting-portal.md?raw=true`,
   `Contoso_Grand_Hotel_Performance_Report.pdf`). Browsers open a Markdown,
   JSON or PDF file in the tab, so "Download the RFP" shows text and the learner
   has to save it by hand. Adding `download` to the anchor makes the browser
   save the file directly. Markdown cannot carry the attribute, and the README
   copies are read on GitHub, so it is added here for every lab page.

   Only same-origin links to a file inside a lab folder qualify: browsers ignore
   `download` on cross-origin URLs (such as GitHub `/raw/` links), so a lab that
   wants a forced save links the site-hosted copy instead. Documents and
   archives qualify anywhere in the lab folder. Text files also qualify only
   under `assets/`, which keeps page links such as `../other-lab/README.md`
   opening normally.
*/
(function () {
  var BINARY = /\.(?:zip|pdf|docx|xlsx|pptx|csv)$/i;
  var TEXT = /\.(?:md|json|txt|ya?ml)$/i;

  function isLabMaterial(url) {
    if (url.origin !== location.origin) return false;
    if (!/\/labs\/[^/]+\//.test(url.pathname)) return false;
    return BINARY.test(url.pathname) ||
      (TEXT.test(url.pathname) && /\/assets\//.test(url.pathname));
  }

  function run() {
    document.querySelectorAll('a[href]').forEach(function (a) {
      if (a.hasAttribute('download')) return; // keep a filename an author chose
      var url;
      try {
        url = new URL(a.getAttribute('href'), location.href);
      } catch (e) {
        return;
      }
      if (isLabMaterial(url)) a.setAttribute('download', '');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
