# PRD: Diksha & Vaibhav Wedding Invitation Website

**For:** Claude Code
**Goal:** A single-page, mobile-first Hindi wedding invitation that looks like the printed card brought to life, shared by link on WhatsApp.

## 0. Instructions to Claude Code

1. Read this whole file, then look at every image in `assets/` (`ref-*.jpg` are photos of the printed card and are the visual source of truth).
2. Propose a short build plan, then build section by section.
3. Copy all Hindi text **exactly** from section 5. Do not translate, rephrase or invent names, dates, times or venues.
4. Do not invent content that is missing (times, photos, love story, dress code). Leave it out.
5. The reference site (section 3) is inspiration for flow only. Do not copy its code, images, text or branding.
6. Check the result in a browser at 360, 390, 430, 768 and 1440 px widths before calling it done.

## 1. Product summary

| Item | Value |
|---|---|
| Couple | आयुष्मती दीक्षा (bride) and आयुष्मान वैभव (groom) |
| Wedding | Sunday, 24 January 2027, Triyuginarayan Temple, Uttarakhand |
| Reception | Thursday, 28 January 2027, 7:00 PM, Indore |
| Host | Bride's family (श्रीमती छाया एवं श्री प्रकाश मालवीया) |
| Language | Hindi (Devanagari) |
| Audience | Family and friends of all ages, mostly on phones, opening from WhatsApp |

**Success means:** an elderly guest can open the link, tap once, and find the dates and venues without help.

## 2. Design system (taken from the card)

**Mood:** soft royal Mughal garden. Sage green paper, lavender florals, maroon ink, antique gold, pointed arches, carved lattice (jaali), elephant baraat.

Starting colors (tune against the `ref-*.jpg` photos, which have a warm indoor cast):

| Token | Hex | Use |
|---|---|---|
| `--sage` | `#DCE5D5` | Main paper background |
| `--sage-deep` | `#8FA9A0` | Outer border, frames |
| `--lavender` | `#B79BC0` | Jaali cut-outs, florals |
| `--maroon` | `#6E2F42` | All body text and line art |
| `--gold` | `#B8903F` | Borders, medallion, highlights |
| `--teal` | `#2F5257` | Ganesha oval |
| `--cream` | `#F6F1E4` | Cards |

**Fonts (Google Fonts):** `Rozha One` for headings and names, `Tiro Devanagari Hindi` for body and shlokas. Body text at least 17 px on mobile, line height 1.7 or more.

**Recurring motifs:** pointed-arch content frame, floral top corners, golden-brown meadow at section bottoms, line art (dholak and shehnai, bride and groom with varmala, trumpet players, kalash). Draw line art as original SVG in maroon.

## 3. Reference site

`https://invitima.com/templates/vrindavan-bliss` (full screen: `/template-frame/vrindavan-bliss`)

Observed flow: full-screen "tap to open" door, golden light burst, illustrated hero with names revealed letter by letter and falling petals, nimantran card, countdown on a swing, scratch-to-reveal date, couple, family, event cards on a timeline, love story, photo carousel, venue cards with maps, RSVP, wishes wall, contacts, closing shloka.

| Reference feature | Our version |
|---|---|
| Blue Moroccan doors | Two jaali lattice panels with Ganesha medallion, from our card cover |
| Radha-Krishna night-to-day hero | Elephant baraat procession under floral arch |
| Jhoola countdown | Countdown on a swaying toran |
| Scratch card | Keep, to reveal the wedding date |
| Event timeline | Keep, 4 events |
| Venue maps, contacts, shloka finale | Keep |
| Love story, gallery, wishes wall, dress code | Omit (no content, and the wishes wall needs a backend) |

## 4. Page structure

| # | Section | Content | Animation |
|---|---|---|---|
| 1 | Opening gate | Jaali panels, Ganesha medallion, "॥ शुभ विवाह ॥", दीक्षा संग वैभव, button "निमंत्रण खोलें" | Gold shimmer on medallion. On tap, panels swing open in 3D (about 1.2 s) with a warm light burst. Music starts on this tap |
| 2 | Hero | Shubh Vivah heading, names, date, `baraat-elephant.jpg` | Floral corners bloom in, names reveal, procession slides in and gently bobs, petals fall |
| 3 | Ganesh shloka | 5.1 | Small diya flicker, text fades up |
| 4 | Nimantran | 5.2 and 5.3 | Arch border draws itself, lines reveal in order |
| 5 | Countdown and date reveal | To 24 January 2027 | Toran sway, scratch canvas plus a "तारीख़ देखें" button |
| 6 | Mangalik Karyakram | 5.4 | Maroon-framed cards slide in from alternate sides, dholak bounces once |
| 7 | Venues | 5.5 | Arch frames, "रास्ता देखें" map buttons |
| 8 | Family | 5.6 | Staggered fade, pill headings like the card |
| 9 | Bal Manuhar | 5.7 | Playful bounce, small balloons or flowers |
| 10 | Contact and RSVP | 5.8 | Buttons pulse once |
| 11 | Closing | Couplet in 5.9 | Petal shower, procession walks off |

A small floating mute button stays visible after the gate opens.

## 5. Content (verbatim)

### 5.1 Opening shlokas

```
॥ ॐ श्री गणेशाय नमः ॥
वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।
निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
॥ शगुन के मधुर पल ॥
```

Second shloka, above the nimantran:

```
॥ श्री गणेशाय नमः ॥
गणानां त्वा गणपतिं हवामहे कविं कवीनामुपमश्रवस्तमम्।
ज्येष्ठराजं ब्रह्मणां ब्रह्मणस्पत आ नः शृण्वन्नूतिभिः सीद सादनम्॥
```

### 5.2 Nimantran

```
मान्यवर / आत्मीय स्वजन,
भगवान श्री गणेश एवं कुलदेवी की असीम अनुकंपा तथा बड़े-बुजुर्गों के आशीर्वाद से हमारे परिवार में हमारी सुपुत्री के शुभ विवाह का मांगलिक अवसर आया है:
```

### 5.3 Couple

```
आयुष्मती दीक्षा
(पौत्री: स्व. श्रीमती विमला देवी एवं स्व. श्री रामदयाल मालवीया जी)
(सुपुत्री: श्रीमती छाया एवं श्री प्रकाश मालवीया, निवासी: कल्याण, जिला ठाणे, महाराष्ट्र)

संग

आयुष्मान वैभव
(पौत्र: स्व. श्रीमती शोभा - श्री शिव प्रसाद जोशी जी)
(सुपुत्र: श्रीमती रश्मि एवं श्री विशाल जोशी जी, निवासी: इंदौर, मध्य प्रदेश)

॥ के मंगल परिणय ॥
की मधुर बेला में पधारकर वर-वधू को शुभाशीर्वाद प्रदान कर हमें अनुग्रहीत करें....
```

### 5.4 ॥ मांगलिक कार्यक्रम ॥

| Event | Date line |
|---|---|
| श्री गणेश पूजन एवं माता पूजन | 23 जनवरी 2027, शनिवार |
| मंडपाच्छादन (मंडप) | 23 जनवरी 2027, शनिवार |
| शुभ बारात एवं पाणिग्रहण संस्कार | 24 जनवरी 2027, रविवार |
| स्वरुचि भोज एवं आशीर्वाद समारोह | 28 जनवरी 2027, गुरुवार, सायं 7:00 बजे से आपके शुभागमन तक |

Text on the reception card:

```
आत्मीय स्वजन,
"खुशियों की इस शाम को यादगार बनाने के लिए, सपरिवार पधारकर हमें अनुग्रहीत करें।"
```

### 5.5 Venues

```
॥ शुभ विवाह स्थल ॥
पावन श्री त्रियुगीनारायण मंदिर प्रांगण
ग्राम त्रियुगीनारायण, तहसील ऊखीमठ, जिला रुद्रप्रयाग (उत्तराखंड) में सम्पन्न होगा।

॥ समारोह स्थल ॥
ग्रेटर बाबा गार्डन
एयरपोर्ट रोड, सुपर कॉरिडोर चौराहा, इंदौर (म.प्र.)

नोट: वैदिक पाणिग्रहण संस्कार श्री त्रियुगीनारायण मंदिर (उत्तराखंड) में तथा स्वरुचि भोज एवं आशीर्वाद समारोह ग्रेटर बाबा गार्डन, इंदौर (म.प्र.) में आयोजित है।
```

Map links:
- `https://www.google.com/maps/search/?api=1&query=Triyuginarayan+Temple+Rudraprayag+Uttarakhand`
- `https://www.google.com/maps/search/?api=1&query=Greater+Baba+Garden+Super+Corridor+Airport+Road+Indore`

### 5.6 Family

**स्वागतातुर**
```
श्रीमती गंगादेवी मालवीया – स्व. श्री धन्नालाल मालवीया जी
श्रीमती अर्चना – श्री घनश्याम मालवीया जी
श्रीमती नीता – श्री उमेश मालवीया जी
श्री गोपाल – स्व. श्रीमती विजया मालवीया जी
श्रीमती सीमा – श्री राजेश मालवीया जी
```

**विनीत**
```
श्रीमती छाया – श्री प्रकाश मालवीया
(एवं समस्त परिवार)
```

**दर्शनाभिलाषी**
```
श्री रमेशचंद्र मालवीया जी
श्रीमती संध्या शर्मा जी
श्रीमती माधुरी – श्री अनिल मालवीया जी
श्रीमती ज्योति – श्री विशाल मालवीया जी
श्रीमती नेहा – श्री आनंद मालवीया जी
श्रीमती स्वीटी – श्री अमित मालवीया जी
श्रीमती पूजा – श्री मधुर मोदानी जी
श्रीमती रितिका – श्री आकाश चौहान जी
```

**प्रतीक्षारत**
```
प्रशांत, कार्तिकेय, कृष्ण, मयूर, शुभ, इशिता, इशांत, आरव, वंशिका, श्रुति, ईशा, कणिका, मानवी
```

**ननिहाल पक्ष**
```
श्रीमती मालती – श्री सत्यनारायण शर्मा जी
श्रीमती आरती – श्री मनीष शर्मा जी
श्रीमती ज्योति शर्मा जी
श्रीमती संध्या – श्री महेश पाठक जी
श्रीमती निकिता – श्री गणेशन पाठक जी
```

### 5.7 बाल मनुहार

```
"मेरी बुआ/दीदी की शादी में जलूल-जलूल आना..."
हिरल, हेत्विक, रैजल
```
"जलूल-जलूल" is intentional child-speak. Do not correct it.

### 5.8 संपर्क सूत्र

- 70453 25258 → `tel:+917045325258`
- 70453 25487 → `tel:+917045325487`
- RSVP button: `https://wa.me/917045325258?text=` with a URL-encoded message: "हम दीक्षा संग वैभव के विवाह समारोह में सम्मिलित होंगे।" No form and no backend.

### 5.9 Closing couplet

```
भेज रहा हूँ, स्नेह निमंत्रण प्रियवर तुम्हें बुलाने को।
हे मानस के राजहंस, तुम भूल न जाना आने को॥
```

## 6. Assets

| File | Use |
|---|---|
| `baraat-elephant.jpg` | Hero and closing procession |
| `ganesha-medallion.jpg` | Gate medallion (mask to an oval) |
| `floral-top.jpg` | Reference for floral corners |
| `floral-bottom-ref.jpg` | Color reference only, contains text |
| `ref-*.jpg` | Design reference only, never shown on the site |

These are cropped from phone photos. Remove backgrounds and soften edges with feathered masks. Keep file paths in one config object so sharper originals can be swapped in. Draw the jaali lattice, arches, borders and line art in SVG/CSS. Optimise images to WebP.

**Music:** play `assets/music.mp3` if present (soft shehnai, looped, low volume). If absent, hide the mute button.

## 7. Technical requirements

- Plain HTML, CSS and JavaScript. No framework, no backend. GSAP with ScrollTrigger is allowed.
- Files: `index.html`, `styles.css`, `script.js`, `content.js` (all text and dates), `assets/`.
- Countdown target `2027-01-24T00:00:00+05:30`, shown as days, hours, minutes, seconds. No muhurat time is given. After that date show "शुभ विवाह सम्पन्न".
- Animate only `transform` and `opacity`. Limit petals to about 20 on phones and pause them when the tab is hidden.
- Honour `prefers-reduced-motion`: replace movement with simple fades.
- Mobile first. Tap targets at least 44 px. No horizontal scrolling. Use `100dvh` for full-screen sections. On desktop, centre a column up to 520 px on a patterned background.
- Load under 3 s on 4G, first load under 2 MB excluding music.
- Add `<meta name="robots" content="noindex">` because the page has family names and phone numbers.
- WhatsApp preview: Open Graph title "दीक्षा संग वैभव | शुभ विवाह", description "24 जनवरी 2027", image 1200×630 (JPEG, under 300 KB) with an absolute URL.
- Deploy to GitHub Pages, Vercel or Netlify, with steps in a `README.md`.

## 8. Acceptance checklist

- [ ] Every name, date, venue and number matches section 5
- [ ] Gate opens on one tap, in the WhatsApp in-app browser on Android and iPhone too
- [ ] Music can be muted and never plays before the tap
- [ ] Devanagari matras and conjuncts render correctly, including during letter animations (animate whole words, never single characters)
- [ ] Countdown, call, WhatsApp and map links work
- [ ] Smooth on a mid-range Android phone
- [ ] Reduced-motion mode is readable
- [ ] Link preview shows correctly in WhatsApp

## 9. Open items (build with the defaults, keep easy to change)

| Question | Default used |
|---|---|
| Printed card says "सौ. कां. दीक्षा / चि. वैभव"; typed text says "आयुष्मती / आयुष्मान" | Typed text |
| Card repeats "आत्मीय स्वजन," | Shown once |
| Couplet spelling on card: "हुँ", "भुल" | "हूँ", "भूल" |
| Times for 23 and 24 January | Not shown |
| Venue for the 23 January functions | Not stated |
| Which number receives WhatsApp RSVP | 70453 25258 |
| Exact map pins | Search links; replace with confirmed pins |
| Background music file | None |
