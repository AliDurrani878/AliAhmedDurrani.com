(function () {
  var form = document.getElementById('msg'), status = document.getElementById('status'), btn = document.getElementById('send');
  function say(t) { status.textContent = t; }
  var loadedAt = Date.now(), lastSent = 0;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // Spam traps: a hidden field people never see, a form filled faster than a person can type, and repeat sends.
    if (form.elements._gotcha.value) { form.reset(); say('Message sent. Thank you, I will reply by email.'); return; }
    if (Date.now() - loadedAt < 4000) { say('That was quick. Wait a few seconds and send again.'); return; }
    if (Date.now() - lastSent < 60000) { say('Your message was already sent. Wait a minute before sending another.'); return; }
    var name = form.elements.name.value.trim(), email = form.elements.email.value.trim(), message = form.elements.message.value.trim();
    if (!name || !message) { say('Add your name and a message, then send again.'); return; }
    if (name.length > 100 || email.length > 254 || message.length > 4000) { say('That message is too long. Shorten it and send again.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say('That email address looks incomplete. Check it and send again.'); return; }
    if (form.action.indexOf('FORM_ID') !== -1) { say('This form is not connected yet. It will work once the site owner finishes setup.'); return; }
    btn.disabled = true; say('Sending…');
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' }, credentials: 'omit', referrerPolicy: 'origin' })
      .then(function (r) {
        if (r.ok) { lastSent = Date.now(); form.reset(); say('Message sent. Thank you, I will reply by email.'); }
        else { say('The message did not send. Try again in a minute.'); }
      })
      .catch(function () { say('The message did not send. Check your connection and try again.'); })
      .then(function () { btn.disabled = false; });
  });
})();
