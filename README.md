# Summit ATA Martial Arts

Website for Summit ATA Martial Arts, a taekwondo school in Morristown, Tennessee, owned and operated by Melynda Cordry.

The goal is a fast, low-maintenance site that is inexpensive to host and lets Melynda update published copy and photos without editing code. The current student portal is not part of this site; student services will remain in the school's student management system.

## Direction

- Keep the recognizable red, blue, black, and white palette, with a cleaner layout, more breathing room, and strong photography.
- Use Astro to generate a static site. Start without a UI framework; add one only if an interactive feature needs it.
- Use Sanity as the hosted content management system (CMS). Astro does not include an admin portal. Sanity Studio provides an authenticated editor for published-site text and images.
- Host the generated static site on Cloudflare Pages. No application server, database, or student data is needed for the public website.
- Link trial-class calls to action to the existing booking or lead system rather than collecting personal information in a new form.

CMS access should be limited to Melynda's account. Enable multi-factor authentication, invite no other editors, and never put CMS credentials or the Cloudflare deploy-hook URL in client-side code or source control. The Sanity production dataset will contain public website content only; published content is publicly readable by design.

## Existing Site Content

The current homepage at [summitata.com](https://summitata.com) highlights:

- ATA Tigers for ages 4–6
- Karate for Kids for ages 7–12
- Teens & Adults for ages 13+
- Gum Do
- Melynda's story and the school's focus on confidence and personal development
- Trial-class offers, testimonials, phone, location, and social links

These are a starting inventory, not a commitment to preserve every page or claim. Confirm current program names, age ranges, offers, schedule, contact details, and image permissions before launch. The student login/portal will not be recreated here.

## Architecture

1. Astro source code and Sanity content schemas live in GitHub.
2. Melynda edits all public copy, program details, offers, testimonials, contact/social links, and images in her authenticated Sanity Studio account.
3. Publishing content triggers a Sanity webhook to a Cloudflare Pages Deploy Hook. The hook URL is a secret and must be kept in Sanity's webhook settings, not in the repository or browser code.
4. Cloudflare Pages builds Astro, which reads published Sanity content at build time, then serves the generated static output from `dist/`.
5. Git pushes deploy code changes; pull requests can use Cloudflare preview deployments. CMS content publishes trigger a production rebuild without a code change.

Keep any required build-time Sanity read token in Cloudflare Pages environment variables. A public Sanity dataset may allow builds to read published content without a token; never use a write token in the site build or public browser code. Do not commit `.env` files.

Cloudflare Pages is the preferred host for its simple Git integration, CMS Deploy Hooks, and free static hosting limits suitable for this site. Current documented Free limits include 500 builds/month, 20,000 files per site, and 25 MiB per file; verify current limits before launch. The site has no request-time server compute. Use Terraform for DNS and other Cloudflare infrastructure where provider coverage is suitable, and keep infrastructure changes separate from routine content publishing. GitHub Actions can run code checks before changes merge.

## Content Editing

The intended editing boundary is all public text and images: site-wide contact details and social links, page copy, program descriptions and age ranges, calls to action and offers, testimonials, and image assets with alt text. Layout, page structure, styling, and navigation remain code changes. A content publish updates the live site after Cloudflare completes its rebuild.

### Draft preview

The Studio's Presentation tool can show drafts from the production dataset in a named, server-rendered Cloudflare Preview under the existing Worker. The public site remains a static build and reads only published content. Draft edits do not trigger a public deployment. The preview uses a signed, eight-hour, HTTP-only session cookie and a server-only Sanity Viewer token. Preview responses are not cached and request that search engines do not index them.

To configure the preview:

1. Create a Sanity API token with Viewer permissions; never commit it or share it in chat. For local development, copy `.dev.vars.example` to `.dev.vars` and put the token there. This file is ignored by Git.
2. Set `PUBLIC_SANITY_STUDIO_URL` in the root `.env` to the Studio URL (the default is `http://localhost:3333`). Set `SANITY_STUDIO_PREVIEW_URL` in `studio/.env` to the preview frontend URL (default `http://localhost:4321`). These are public URLs, not secrets.
3. Add the preview frontend origin to the Sanity project's CORS settings with credentials enabled. Use `http://localhost:4321` for local testing and add the deployed preview origin separately.
4. Start the frontend with `SANITY_PREVIEW_BUILD=true npm run astro -- dev --background` and the Studio with `npm run dev` from `studio/`. Open the Presentation tool. Use `npm run astro -- dev stop` to stop the frontend.
5. To deploy the named Preview, ensure `.dev.vars` contains only the preview token, then run `PUBLIC_SANITY_STUDIO_URL=https://summitata.sanity.studio SANITY_PREVIEW_BUILD=true npx cf previews deploy --preview-name sanity-content --secrets-file .dev.vars`. This builds the SSR version and uploads the file's contents as Preview secrets; it does not deploy to production. Set `SANITY_STUDIO_PREVIEW_URL` to the Preview URL when building or deploying Studio. Rebuild and redeploy each after changing its URL.

The named Preview has a stable URL but needs its own deployment workflow for future code changes; the public site's build hook does not update it. Cloudflare may remove the least recently deployed Preview if the account reaches its per-Worker Preview limit. A visitor without a valid preview session sees only published content. Preview URLs and sessions should still be treated as sensitive, and draft access requires the Sanity token and a valid Studio-generated preview URL. The current integration previews drafts; it does not switch between Content Releases.

If Cloudflare Access is enabled for the Worker's Previews, editors must be allowed by its policy and sign in to the preview URL in a separate tab before using Presentation. Browsers that block cross-site cookies may need a site-specific tracking-protection exception for the Studio; without one, the Access login page may fail to load in the embedded preview.

## Deployment Checklist

- Create the GitHub repository and protect the production branch.
- Create the Sanity project and production dataset; configure Melynda's account with MFA and do not add other editors.
- Create a Cloudflare Pages project connected to the repository. Use `npm run build` and `dist` as the Astro build command and output directory.
- Add a build-time Sanity read token as a Cloudflare environment variable only if required for the selected dataset; never add a write token to site code or build variables.
- Create a Cloudflare Pages Deploy Hook and configure Sanity to call it only for published changes in the production dataset. Keep its unique URL secret.
- Configure the production domain and verify DNS, HTTPS, redirects, and any existing URL redirects before launch.
- Test desktop/mobile layouts, accessible navigation, images, contact links, social links, and a content edit from Melynda's account.
- Confirm no student portal route, login, student data, or sensitive CMS credentials are included in the public site.

## Open Decisions

- Identify the existing trial/lead booking URL.
- Confirm the source and usage permissions for existing photos, logo, testimonials, and program descriptions.
- Confirm the GitHub organization/account, production domain ownership, Cloudflare account, and which email/account Melynda will use for Sanity access.
