// The email and DM alternatives also work when Formspree is unconfigured.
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
    lines.push('Tech pack: ' + (val('f-tech') || '(to confirm)'));
    if (val('f-notes')) lines.push('Fixed requirements: ' + val('f-notes'));
    return lines.join('\n');
  }

  function render() {
    var text = message();
    preview.textContent = text;
    copied.textContent = '';
    emailBtn.href = 'mailto:' + emails +
      '?subject=' + encodeURIComponent('INNO ROCKS inquiry — ' + (val('f-style') || 'new style')) +
      '&body=' + encodeURIComponent(text);
  }

  box.addEventListener('input', render);
  box.addEventListener('change', render);
  render();

  var form = $('inquiry-form');
  if (form && window.fetch && window.FormData && window.AbortController) {
    var submit = form.querySelector('[type="submit"]');
    var status = $('form-status');
    var pending = false;
    var changed = false;

    form.addEventListener('input', function () {
      changed = true;
      if (!pending) {
        submit.disabled = false;
        status.textContent = '';
      }
    });

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (pending || submit.disabled) return;
      var data = new FormData(form);
      var controller = new AbortController();
      var timer = setTimeout(function () { controller.abort(); }, 20000);
      var sent = false;
      pending = true;
      changed = false;
      submit.disabled = true;
      submit.textContent = 'Sending…';
      status.textContent = 'Sending your inquiry…';
      status.removeAttribute('data-error');
      try {
        var response = await fetch(form.action, {
          method: 'POST', body: data, headers: { Accept: 'application/json' },
          signal: controller.signal
        });
        var result = await response.json();
        if (response.ok && result.ok !== false && !(result.errors && result.errors.length)) {
          sent = true;
          status.textContent = changed ? 'Inquiry sent. Your latest edits have not been sent.' : 'Thank you. Your inquiry has been sent.';
        } else {
          status.dataset.error = 'true';
          status.textContent = 'Your inquiry was not sent. Check your details and try again, or use the email option below.';
        }
      } catch (error) {
        status.dataset.error = 'true';
        status.textContent = 'We could not confirm delivery. Your details are still here. You can also send them by email below.';
      } finally {
        clearTimeout(timer);
        pending = false;
        submit.textContent = 'Send inquiry';
        // Prevent duplicates while allowing a new inquiry if fields changed during the request.
        submit.disabled = sent && !changed;
      }
    });
  }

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
