// Inquiry builder: nothing is submitted; it prepares an email / DM message.
(function () {
  var box = document.querySelector('.builder');
  if (!box) return;
  var $ = function (id) { return document.getElementById(id); };
  var emails = box.dataset.emails, ig = box.dataset.ig;
  var preview = $('preview'), emailBtn = $('email-btn'), copied = $('copied');
  var val = function (id) { return $(id).value.trim(); };

  function message() {
    var lines = ['START', 'Hello INNO ROCKS, I would like to start an inquiry.'];
    [['Name', 'f-name'], ['Company / brand', 'f-company'], ['Email', 'f-email']].forEach(function (f) {
      if (val(f[1])) lines.push(f[0] + ': ' + val(f[1]));
    });
    lines.push('Style: ' + (val('f-style') || '(to confirm)'));
    lines.push('Estimated quantity: ' + (val('f-qty') || '(to confirm)'));
    lines.push('Tech pack: ' + $('f-tech').value);
    if (val('f-notes')) lines.push('Fixed requirements: ' + val('f-notes'));
    return lines.join('\n');
  }

  function render() {
    var text = message();
    preview.textContent = text;
    emailBtn.href = 'mailto:' + emails +
      '?subject=' + encodeURIComponent('INNO ROCKS inquiry — ' + (val('f-style') || 'new style')) +
      '&body=' + encodeURIComponent(text);
  }

  box.addEventListener('input', render);
  box.addEventListener('change', render);
  render();

  $('copy-btn').addEventListener('click', function () {
    var text = message();
    function done() {
      copied.textContent = 'Copied — paste it into an email to ' + emails.replace(',', ' / ') + ', or DM it to ' + ig + '.';
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); }
      catch (e) { copied.textContent = 'Copy failed — select the message above and copy it manually.'; }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  });
})();
