/* OkoTeq Designs: shared connection and helpers.
   Load AFTER the supabase-js script on every page that needs data. */
(function () {
  var SUPABASE_URL = 'https://ldyakrsibmlbbzxvuity.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_BV5IvpshjRo9ECP_CClI0Q_srVPTMd0';

  var db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function safeUrl(u) {
    try {
      var x = new URL(u, location.href);
      return x.protocol === 'http:' || x.protocol === 'https:' ? x.href : '';
    } catch (e) { return ''; }
  }

  function fmtDate(d) {
    try {
      return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) { return ''; }
  }

  /* Turns the plain text written in the admin into safe HTML:
     blank line = new paragraph, "## " = heading, "- " lines = bullet list. */
  function render(text) {
    return String(text || '').replace(/\r/g, '').split(/\n{2,}/).map(function (block) {
      block = block.trim();
      if (!block) return '';
      if (block.indexOf('## ') === 0) return '<h2>' + esc(block.slice(3)) + '</h2>';
      var lines = block.split('\n');
      if (lines.every(function (l) { return l.indexOf('- ') === 0; })) {
        return '<ul>' + lines.map(function (l) { return '<li>' + esc(l.slice(2)) + '</li>'; }).join('') + '</ul>';
      }
      return '<p>' + lines.map(esc).join('<br>') + '</p>';
    }).join('');
  }

  window.OKO = { db: db, esc: esc, safeUrl: safeUrl, fmtDate: fmtDate, render: render };
})();
