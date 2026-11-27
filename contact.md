---
title: Contact
permalink: /contact/
eyebrow: Connect
lede: Questions, ideas, stories, or a request to speak. Reach out.
description: "Contact ARK Mental Wellness Center in Eugene, Oregon."
---

<div class="callout callout--crisis">
<p><strong>If you are in crisis, do not use this form.</strong> Call or text <a href="tel:988">988</a>. Veterans press 1. In an emergency, call <a href="tel:911">911</a>.</p>
</div>

{% include disclaimer.html %}

## Send a message

{% include form-status.html %}
<form class="site-form" {% include form-action.html %}>
  <input type="hidden" name="_subject" value="Message from arkmwc.com">
  <input type="hidden" name="form" value="contact">
  <div class="hp" aria-hidden="true"><label for="c-gotcha">Leave this blank</label><input id="c-gotcha" type="text" name="_gotcha" tabindex="-1" autocomplete="off"></div>
  <div><label for="c-name">Your name</label><input id="c-name" name="name" type="text" autocomplete="name" required></div>
  <div><label for="c-email">Email</label><input id="c-email" name="email" type="email" autocomplete="email" required></div>
  <div><label for="c-topic">Topic</label>
    <select id="c-topic" name="topic"><option>General question</option><option>Veterans and families</option><option>KLIT News story or tip</option><option>Speaking or education request</option><option>Partnership</option><option>Other</option></select></div>
  <div><label for="c-msg">Message</label><textarea id="c-msg" name="message" required></textarea></div>
  <p class="form-note">Messages are read during normal hours. Please do not include medical details. See our <a href="{{ '/privacy/' | relative_url }}">Privacy Policy</a>.</p>
  <div><button class="btn btn--outline" type="submit">Send</button></div>
  <p class="form-status form-note" tabindex="-1" aria-live="polite"></p>
</form>

## Other ways to reach ARK

- **Email:** {% if site.contact_email != "" %}<a href="mailto:{{ site.contact_email }}">{{ site.contact_email }}</a>{% else %}<!-- TODO: set contact_email in _config.yml -->Coming soon{% endif %}
- **Instagram:** [@cptarkennedy](https://instagram.com/cptarkennedy)
- **Location:** Eugene, Oregon
