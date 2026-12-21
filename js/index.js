(function () {
  var form = document.getElementById('msg'), status = document.getElementById('status');
  function say(t) { status.textContent = t; }
  var loadedAt = Date.now();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // Spam traps: a hidden field people never see, and a form filled faster than a person can type.
    if (form.elements._gotcha.value) { form.reset(); say('Message sent. Thank you, I will reply by email.'); return; }
    if (Date.now() - loadedAt < 4000) { say('That was quick. Wait a few seconds and send again.'); return; }
    var name = form.elements.name.value.trim(), email = form.elements.email.value.trim(), message = form.elements.message.value.trim();
    if (!name || !message) { say('Add your name and a message, then send again.'); return; }
    if (name.length > 100 || email.length > 254 || message.length > 4000) { say('That message is too long. Shorten it and send again.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say('That email address looks incomplete. Check it and send again.'); return; }
    // Standard submission: the browser goes to Formspree, which shows its human check and then a confirmation page.
    say('Sending…');
    form.submit();
  });
})();
