---
title: Community Alliances
permalink: /community-alliances/
eyebrow: Companion to the Resilience Story
lede: Resilience is built together. Tell us who you are and how you would like to connect.
description: "Join ARK Mental Wellness Center's community alliances."
---

<!-- DRAFT: confirm with Anthony — what Community Alliances means in practice and who it is for. -->

Community Alliances connects people and groups who share ARK's work: veterans and families, peer groups, faith and cultural communities, schools, artists, and local organizations. An alliance is a relationship, not a contract. It does not mean ARK endorses, or is endorsed by, any organization.

## Share your interest

{% include form-status.html %}
<form class="site-form" {% include form-action.html %}>
  <input type="hidden" name="_subject" value="Community Alliances inquiry (arkmwc.com)">
  <input type="hidden" name="form" value="community-alliances">
  <div class="hp" aria-hidden="true"><label for="ca-gotcha">Leave this blank</label><input id="ca-gotcha" type="text" name="_gotcha" tabindex="-1" autocomplete="off"></div>
  <div><label for="ca-name">Your name</label><input id="ca-name" name="name" type="text" autocomplete="name" required></div>
  <div><label for="ca-email">Email</label><input id="ca-email" name="email" type="email" autocomplete="email" required></div>
  <div><label for="ca-org">Organization or community (optional)</label><input id="ca-org" name="organization" type="text" autocomplete="organization"></div>
  <div><label for="ca-type">I am</label>
    <select id="ca-type" name="type">
      <option>A veteran or service member</option>
      <option>A family member or caregiver</option>
      <option>A community or peer group</option>
      <option>A nonprofit or organization</option>
      <option>An artist, writer, or researcher</option>
      <option>Other</option>
    </select></div>
  <div><label for="ca-msg">How would you like to connect?</label><textarea id="ca-msg" name="message" required></textarea></div>
  <p class="form-note">Please do not share medical details or crisis information here. This form is not monitored around the clock. In a crisis, call or text 988. Veterans press 1.</p>
  <div><button class="btn btn--outline" type="submit">Send</button></div>
  <p class="form-status form-note" tabindex="-1" aria-live="polite"></p>
</form>

[Back to the Resilience Story]({{ '/resilience-story/' | relative_url }})
