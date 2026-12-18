# Missing Information, Credentials & Remaining Limitations

No placeholder phone numbers, fake handles, fake testimonials, or secret tokens were invented or placed in the website source code.

---

## 1. Studio Contact Details Requiring Confirmation

- **Email (`xixi.studioo@gmail.com`):** Verified from the source Google Drive folder owner metadata and wired into `src/data/studio.ts` (`STUDIO_CONTACT.email`). Confirm whether this should remain the primary client inquiry email or be replaced by a custom domain email.
- **WhatsApp / Phone Number:** Not present in any workspace file. Currently the Contact `"Open in WhatsApp"` action opens `https://wa.me/?text=...` (prefilled message ready for the visitor to select/paste once a destination number is added). Once you provide your WhatsApp number (e.g., `91XXXXXXXXXX`), update `whatsappShareHref` in `src/components/Contact/Contact.tsx` to `https://wa.me/91XXXXXXXXXX?text=...`.
- **Instagram Handle:** Not confirmed in the source assets (Drive owner display name is `xixi.studioo`). Add your exact `@handle` link to `Navigation`, `Contact`, and `Footer` once confirmed.

---

## 2. Project Attribution Confirmations

- **Lookbook Motion Study (`REELS/IMG_4495.mp4`):** Marked `selfInitiated: true` because no client brand appears in the footage.
- **Bridal & Festive Editorial (`REELS/IMG_4478.mp4` & `STORIES/IMG_6302.PNG`):** Labeled descriptively without an invented client name.

---

## 3. External Services & Deployment Limitations

- **Form Backend:** No backend API/CRM keys (e.g., Resend, Formspree, Supabase) were supplied, so the Contact inquiry form uses zero-backend `mailto:` and prefilled `wa.me` actions plus clipboard copy rather than simulating a fake server submission.
- **Real Mobile Device Testing:** Verified via Playwright desktop + mobile emulation (`390×844` and `320×568`); physical iPhone Safari and Instagram/WhatsApp in-app browser testing should be performed once deployed to a staging URL.
- **GitHub / Hosting Credentials:** Local environment currently has `git` configured (`user.name=veer`, `user.email=veernagda2006@gmail.com`) without `gh` CLI or SSH keys in `~/.ssh`. See final assistant response for exact GitHub push status.
