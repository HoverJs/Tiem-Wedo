# WeDO Skin Clinic booking demo

Nine independent Google Stitch exports connected as a static HTML5, Tailwind CSS and Vanilla JavaScript website. The original page layouts, Vietnamese medical information, doctor descriptions, prices, typography and glass effects are retained. No installation, build process, framework, backend, database, environment variables or real booking service is required.

## Files

```text
wedo-booking-demo/
  index.html
  results.html
  pricing.html
  treatments/
    botox.html
    filler.html
    skin-booster.html
    mesotherapy.html
    prp-prf.html
    biostimulation.html
  assets/
    images/                 Original extracted Base64 assets, including the exact logo
    css/global.css          Shared navigation, accessibility and responsive fixes
    js/navigation.js        Navigation, treatment routes, modal accessibility
    js/booking.js           Shared simulated booking and validation
  asset-audit.json           Original remote image URLs and availability results
  image-mapping.json         User-supplied image assignments and source URL mapping
  QA.md                     Implementation and verification report
  vercel.json
  .gitignore
  README.md
```

The untouched original exports remain in `../stitch_wedo_skin_clinic/`, outside this deployment directory. Page-specific styles, Tailwind configuration and interactions remain embedded in each HTML page to preserve the exported designs.

## Run locally

Run these commands from the workspace:

```sh
cd wedo-booking-demo
python -m http.server 8000
```

Open `http://localhost:8000`. Start the server **inside** `wedo-booking-demo`; all internal URLs start at the site root. Directly opening HTML files with `file://` is not supported. If Python is unavailable, use another static HTTP server serving this directory. During implementation, a separate Node HTTP server was used because the host's Python executable was unavailable.

## Push to GitHub

Create an empty repository on GitHub. Inside `wedo-booking-demo`, run:

```sh
git init
git add .
git commit -m "Connect WeDO static booking prototype"
git branch -M main
git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the repository URL with your own. These commands publish only this deployment folder; retain the untouched source folder separately. Alternatively, commit the entire workspace and use `wedo-booking-demo` as Vercel's Root Directory.

## Deploy on Vercel

1. Import your GitHub repository into Vercel.
2. Set **Framework Preset: Other**.
3. Set **Root Directory: `wedo-booking-demo`** if the repository contains the workspace; use the repository root if it contains this folder's contents directly.
4. Override **Build Command** and **Install Command** to be empty. No command is needed for either.
5. Use the project root for **Output Directory** (leave the default unset, or `.` if the UI requires a value).
6. Deploy. Verify `/`, `/pricing.html`, `/results.html` and all six `/treatments/*.html` routes directly, including refresh.

`vercel.json` retains explicit `.html` URLs. There are no SPA catch-all rewrites or server functions. This project has been prepared locally; no GitHub repository or Vercel deployment was created during implementation.

## Simulated booking

The landing form has three steps: concern/treatment/branch/doctor; date/mock slot; customer details/summary/confirmation. Back and forward steps retain the form's in-memory values. Treatment pages default to their own treatment. Pricing buttons choose their service or exact combo, including when its option must be added to the existing form.

All forms validate required fields, customer name, Vietnamese mobile phone format (`0…` or `+84…`), optional email, non-past local dates, mock time slots and consent where present. Quick forms include a mock slot selector and reset control. Every successful submission displays:

> Đặt lịch tư vấn thành công — Đây là bản demo, thông tin chưa được gửi đến phòng khám.

No booking email, SMS, fetch, API request or real appointment reservation occurs. The only booking storage is a session-scoped allowlist: canonical treatment ID (or a source-defined combo), branch index, doctor, date and time slot. Names, telephone numbers, email addresses, notes and medical concerns are never stored in browser storage. Those personal fields remain only in the current form's memory and clear on reload/reset. Reset clears the shared temporary selection. Slots are explicitly labeled as simulated availability.

The original VI/EN controls translate only the sections provided by the source. This is not a fully bilingual website.

## External dependencies and unresolved source placeholders

- Tailwind uses the same `https://cdn.tailwindcss.com?plugins=forms,container-queries` script on all pages. Each original custom configuration is preserved. Google Fonts provides Cormorant Garamond, Be Vietnam Pro and Material Symbols. These external resources require internet access.
- **24 unique original Google-hosted image URLs require Google sign-in. Of these, 11 have now been mapped to user-supplied local images; 13 remain unresolved.** The supplied images populate the landing hero, products, consultation areas, Filler, Skin Booster, Biostimulation, concern portrait, campaign banner and before/after elements, including matching treatment hero and script-driven references. The original clinical descriptions have not been changed. The user confirmed `9.jpg` as Before and `10.jpg` as After; because their status as real treatment results was not confirmed, both landing and results pages explicitly label these as illustration images. `7.jpg` retains its AURA BEAUTÉ branding at the user's explicit request. `4.jpg` duplicates `2.jpg` and is not assigned separately. No user photo was assigned as a named doctor's portrait or clinic branch photo. Those images and other unmatched medical-process/PRP/Mesotherapy assets still need suitable files. See `image-mapping.json` for exact assignments and `asset-audit.json` for the original URLs and local resolutions. The original URLs without a local assignment remain in place; no additional images have been generated.
- Original embedded logo and other Base64 images were extracted byte-for-byte into deduplicated local assets. The WeDO logo was not recreated.
- Generic Facebook, Instagram, YouTube, TikTok, LinkedIn and Zalo root URLs are unverified. Their controls lead to an explanatory notice until official destinations are supplied.
- Privacy policy, terms, science/articles/careers and accessibility footer items had unrelated section destinations. They now lead to the same explicit placeholder notice. No legal documents or destinations were invented. The sitemap item retains the original home destination.
- The landing mobile call control used dummy `0900000000`; it now uses `+84898898875`, already supplied in the original footer and other pages. Existing supplied phone, email and map destinations are preserved; no independent clinic ownership verification is claimed.
- The source review carousel contains explicit bracketed Google review placeholders, not live verified reviews. Those texts and the original case/testimonial content are retained. No review synchronization or external data integration is implemented.

See `QA.md` for checks actually executed and remaining limits.
