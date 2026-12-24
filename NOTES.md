# NOTES — state of the site, for whoever picks this up

Written 24 December 2026 by the task agent that built the redesign. Read this before touching anything.

## What the site is

A static Arabic (Egyptian) guide to furnishing a first home in Egypt: «أول بيت». No framework, no build step, no tracking, no JavaScript. One CSS file, hand-written HTML pages, right-to-left, optimised to be fast on a mid-range phone over mobile data.

Niche and why: the user (Ali) rejected a software-QA niche outright. He accepted home-setup purchasing for newlyweds and first-time renters in Egypt, because the buying questions are real, repeated, and searched in Egyptian Arabic — «قايمة تجهيز العروسة», «افضل نوع حلل», «سخان كهرباء ولا غاز», «افضل مرتبة». The angle that separates the site from the content farms: every article answers one question — will this thing be used every day, or will it sit in the cupboard? — instead of listing products.

Constraints that are not negotiable (they came from Ali, via the parent agent):
- Halal only. No alcohol, gambling, adult, dating, forex or loan-app content.
- No affiliate links anywhere until a program has actually approved him. The disclosure page must stay accurate as that changes.
- No account is created in his name, no money passes through the agent. An affiliate program pays his own Egyptian bank account directly.
- No social accounts run on his behalf. We write; he posts if he wants to.
- He does not look at the site. Never send him a link asking him to check something. The parent agent reviews screenshots.

## Structure

```
index.html          home: hero, trust strip, articles grouped المطبخ / الأجهزة / قرارات وميزانية
kitchen-list.html   قايمة تجهيز مطبخ العروسة
cookware.html       أفضل نوع حلل
heater.html         سخان كهرباء ولا غاز
mattress.html       أفضل مرتبة في مصر
budget.html         إزاي تقسّم ميزانية تجهيز البيت
regrets.html        ٧ حاجات بتتتشتري وعمرها ما بتتستخدم
about.html          من نحن + طريقة الشغل
disclosure.html     سياسة العمولة
credits.html        مصادر الصور + الترخيص
404.html            صفحة الخطأ
style.css           كل التنسيق
favicon.svg         علامة الموقع (بيت أخضر)
hero.jpg, kitchen.jpg, kitchen-clean.jpg, pots.jpg, heater.jpg, bed.jpg, keys.jpg
sitemap.xml, robots.txt, .nojekyll
README.md           وصف قصير للمستودع
NOTES.md            this file
```

Images sit in the repository root, not in a folder, because the GitHub upload page puts dropped files at the root. `images/` in the local working copy is only a staging folder; references in the HTML are bare filenames (`src="hero.jpg"`).

## How a page is built

Copy the shell from an existing article (`cookware.html` is the cleanest). Each page needs, in order:
1. `<head>`: title, meta description, canonical, `og:` tags, link to `style.css`, link to `favicon.svg`.
2. The header block with the brand mark (inline SVG house) and the four-item menu: المقالات، المطبخ، الأجهزة، عن الموقع.
3. `<section class="arthero">` with the article photo and a `.cap` credit chip linking to the Pexels photo page.
4. `<article>`: `<h1>`, the `.meta` line (آخر تحديث، قراءة في N دقايق، `.pill` for the category), then `<h2>` sections. Tables get `data-label` on every `td` — that attribute is what turns the table into readable cards on a phone.
5. The `.aff-slot` (see below), then `</article>`.
6. `<section class="related">` with two cards, then the footer with the credits link.
7. Add the page to `sitemap.xml` and to the home page listing.

## How it is published

Repo: `https://github.com/Lgyash/awwal-beit` (public, branch `main`). Live: `https://lgyash.github.io/awwal-beit/` on GitHub Pages. `.nojekyll` must stay, or Pages will refuse files starting with an underscore.

Publishing is done through the cloud browser, on the browser profile that is signed in to GitHub as `Lgyash` (config-a). The upload page is `https://github.com/Lgyash/awwal-beit/upload/main`. Two things that cost time if you do not know them:
- Setting `input.files` silently does nothing. Files must be dropped with a synthetic `DragEvent('drop')` carrying a `DataTransfer` that holds real `File` objects. Text files are built with `new File([text], name, {type})`; binary images are built by base64-decoding into a `Uint8Array` first, and each `execute-js` script must stay under the 256 KB `--script-file` limit, so images go up in batches of two.
- After the drop, one click on the visible `Commit changes` button submits immediately (there is no second dialog on this page).

Verify the deploy by fetching with a cache-buster, never a plain reload: `https://lgyash.github.io/awwal-beit/style.css?cb=123`. GitHub Pages serves a stale copy from its CDN for a minute or two after a commit, and reporting live state from a plain reload has already produced one wrong report.

## Images and credits

All seven photos come from Pexels. Licence (`https://www.pexels.com/license/`): free for commercial use, attribution not required, modification allowed; you may not resell unaltered copies, imply endorsement, or use a photo as a trademark. We credit anyway, because the parent asked for it.

Every photo is resized (hero 1400px wide, the rest 900px) and re-encoded to progressive JPEG at quality 78, 56–111 KB each. Keep that budget; the site must stay light on a phone.

The credit must match the photo actually on the page. This has already gone wrong once: the home page hero was credited to a photo of a couple with moving boxes (4246087) instead of the keys photo (30332492). `credits.html` is the list; each article's own credit chip under the hero must carry the same Pexels id as its row.

| Page | Photo | Pexels id |
| --- | --- | --- |
| index.html | يد تمسك مفاتيح أمام باب بيت جديد | 30332492 |
| kitchen-list.html | مطبخ خشبي مجهز | 35042480 |
| cookware.html | حلل استانلس | 5782042 |
| heater.html | سخان مياه في الحمام | 9551366 |
| mattress.html | سرير عليه ملاءة بيضاء في ضوء الصبح | 4045542 |
| budget.html | مفاتيح وآلة حاسبة | 8292772 |
| regrets.html | مطبخ حديث | 35419419 |

## The six articles and their status

All six are written, published and live. Each is 900–1,400 words of Egyptian Arabic, with a comparison table or a list, and a "الخلاصة العملية" section that gives a decision rather than a product.

1. `kitchen-list.html` — قايمة تجهيز مطبخ العروسة: إيه اللي تشتريه غالي وإيه اللي تجيبي رخيص. Buy-list article; the one most likely to attract search traffic.
2. `cookware.html` — أفضل نوع حلل: جرانيت ولا استانلس ولا تيتانيوم. Comparison of the three materials actually sold in Egypt.
3. `heater.html` — سخان كهرباء ولا غاز. Decision article built around installation, running cost and flat size.
4. `mattress.html` — أفضل مرتبة في مصر. Decision article; deliberately avoids brand ranking.
5. `budget.html` — إزاي تقسّم ميزانية تجهيز البيت. Money-splitting article, the hub the others link back to.
6. `regrets.html` — ٧ حاجات بتتتشتري في تجهيز البيت وعمرها ما بتستخدم. The "don't buy" piece; it is what makes the site read as advice rather than a shop.

Nothing has been fact-checked against live shop prices recently. The prices quoted are ranges and the pages say so.

## OPEN ITEM — the affiliate link still has to replace each placeholder

Every article has one empty slot just before `</article>`:

```html
<div class="aff-slot" data-aff="cookware-pots"><!-- ... --></div>
```

`data-aff` names the slot: `kitchen-list`, `cookware-pots`, `heater`, `mattress`, `budget`, `regrets`. While the slot holds nothing, `style.css` hides it (`.aff-slot{display:none}`, shown again by `.aff-slot:has(a)`), so the published pages carry no link and no gap.

To place a link, paste this inside that div and change only the URL:

```html
<a class="aff" href="PASTE-THE-AFFILIATE-URL-HERE" rel="sponsored nofollow noopener" target="_blank">شوف السعر على Temu</a>
```

That is the whole mechanic: one `href`, one slot. `rel="sponsored nofollow noopener"` is required on every one of them. `.aff` renders as a green button, full width on a phone. More than one link per article is allowed; add another `.aff-slot` where it belongs, keep the `data-aff` name descriptive.

Where the URL comes from, honestly: the Temu Egypt affiliate page (`https://www.temu.com/eg/affiliate_recruit.html`) loads and is where he joins; it says earnings come from sharing «رابط الإحالة أو الرمز الخاص بك» (your referral link or code), up to 30% commission, up to 500 EGP per invited affiliate and up to 150 EGP per download, withdrawn to a Temu balance or a secure withdrawal route. The link itself is generated inside his affiliate account after sign-in, and that screen cannot be inspected without an account: `affiliate.temu.com` has no DNS record (so third-party guides naming it as the portal are wrong or out of date), and the «انضم الآن مجانًا» button opens a sign-up that needs his own login. So: do not write instructions for the inside of the portal until someone has actually seen it. Ask him for the link, paste it into the slot above.

Before any link goes in: the program must have approved him, `disclosure.html` must say so, and `about.html` must not claim the site is unmonetised.

## Reporting

The parent agent wants a short factual line per working day: what was added, what changed, what is still blocked. Screenshots go to the parent, never to Ali. Never send him a link to check.
