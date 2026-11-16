# India context for a consumer AI mental-wellness app (18+, Android first), as of Nov 2026

Research date: 2026-11-15. About 15 tool calls used. The search tool hit a rate limit twice, so some questions got fewer sources. Many figures come from secondary sources. Nothing was checked against the original PDFs unless stated.

## Need: prevalence, treatment gap, stigma

### Takeaway
The official baseline is still NMHS 2015-16 (about 10.6% of adults, 12 states, 34,802 people). Treatment gaps are above 60% for most disorders. No newer national survey was found. NMHS-2 is reported as ongoing. Stigma data for 18+ students is thin and comes from private surveys.

### Cited Findings
- NMHS 2015-16 (NIMHANS, MoHFW) covered 12 states and 34,802 individuals. Lifetime disorders affected 13.9% of males and 7.5% of females. Urban prevalence was 13.5% and rural 6.9%. About 15% of adults need treatment. The treatment gap is 28-83% by disorder, above 60% for all but epilepsy, and 86% for alcohol use disorders. — [PARI summary mirror](https://ruralindiaonline.org/en/library/resource/national-mental-health-survey-of-india-2015-16-summary/) (secondary mirror, undated; the search tool warned of garbled figures on some mirrors)
- NMHS 2015-16 figures cited in Parliament in Dec 2025: 10.6% of adults and 7.3% of adolescents (13-17 years, 12 states). A Lok Sabha reply on 5 Dec 2025 gave the adult figure. — [The Week, 11 Dec 2025](https://www.theweek.in/news/health/2025/12/11/why-are-mental-health-services-still-out-of-reach-for-millions-in-india.html)
- Up to 92% of people with mental disorders get no proper treatment, per government data cited by the same article. — [The Week, 11 Dec 2025](https://www.theweek.in/news/health/2025/12/11/why-are-mental-health-services-still-out-of-reach-for-millions-in-india.html). This conflicts in scale with the 28-83% by-disorder range above. The 92% figure is an upper bound with no stated method in the source.
- Psychiatrist density is about 0.75 per 100,000, below the WHO minimum of 1 per 100,000 (2025 Indian Journal of Psychiatry study, as cited). — [The Week, 11 Dec 2025](https://www.theweek.in/news/health/2025/12/11/why-are-mental-health-services-still-out-of-reach-for-millions-in-india.html)
- Stigma and awareness: nearly 80% of NMHS respondents had never heard of schizophrenia or bipolar disorder. Nearly 40% do not return after a first consultation (2025 Indian Journal of Psychiatry study, as cited). — [The Week, 11 Dec 2025](https://www.theweek.in/news/health/2025/12/11/why-are-mental-health-services-still-out-of-reach-for-millions-in-india.html)
- Students: an IC3 survey of 8,542 students (2025) found academic pressure the top stressor. Almost 40% did not know where to seek help at school. Students avoid counsellors for fear of judgment. It is a private report, not a government survey. — [Free Press Journal](https://www.freepressjournal.in/study-abroad/one-in-five-students-rarely-feels-calm-ic3-report-exposes-alarming-scale-of-student-mental-health-crisis-in-india) (date not captured)
- NMHS-2, which includes adolescents 13-17, is described as ongoing. — [YourStory, Dec 2025](https://yourstory.com/socialstory/2025/12/how-india-is-building-early-intervention-systems-for-youth-mental-health-by-2026)
- Manodarpan (Education Ministry) survey of 379,842 students in classes VI-XII was released in 2022. — [YourStory, Dec 2025](https://yourstory.com/socialstory/2025/12/how-india-is-building-early-intervention-systems-for-youth-mental-health-by-2026)

### Inferences
- The 2015-16 data is 10 years old. Use it as a floor, and label it with its year in any product copy.
- The core stigma barrier is fear of being seen. This supports an anonymous, private-by-default design.

### Gaps
- UNKNOWN: any NMHS-2 published results.
- UNKNOWN: stigma data for 18-25 adults or college students from a government or peer-reviewed source. Only the IC3 private survey was found.
- UNKNOWN: the original NIMHANS PDF was not opened. Verify the 10.6% and 34,802 figures there.

## Tele-MANAS

### Takeaway
Tele-MANAS is the government 24/7 free tele-mental-health helpline, launched 10 Oct 2022. It reports 47.75 lakh calls and 53 cells in all 36 States and UTs as of Oct 2026. It has an app with a chatbot named "Asmi". The helpline is the natural escalation target for crisis flows.

### Cited Findings
- 47,75,644 calls since launch, 53 operational cells across all 36 States and UTs, as of Oct 2026. The helpline is 14416, toll-free, 24/7. Launched 10 Oct 2022. No named integrated platform. — [Devdiscourse, Oct 2026](https://www.devdiscourse.com/article/headlines/3989919-health-ministry-to-observe-world-mental-health-day-2026-on-oct-10-tele-manas-receives-4775-lakh-calls-since-its-launch)
- App enhancements launched 10 Oct 2025 by Health Minister J.P. Nadda: multilingual interface, chatbot "Asmi", accessibility for visually impaired users, emergency module. Languages listed: English, Hindi, plus Assamese, Bengali, Gujarati, Kannada, Malayalam, Marathi, Tamil, Telugu, Odia, Punjabi. — [BioSpectrum India, 10 Oct 2025](https://biospectrumindia.com/news/16/26793/health-minister-launches-new-initiatives-for-tele-manas-app.html)
- Other sources say 20 languages, depending on state choice (from a Feb 2025 parliamentary reply, as reported). — [Search result summary, secondary](https://organiser.org/2026/03/31/346415/bharat/national-tele-mental-health-programme-transforming-lives-via-multiple-languages/)
- Earlier call totals found in headlines (all secondary): 24 lakh (RTI report), 42 lakh milestone, 23.8 lakh (Apr 2026 item). Dates differ. — [Digital Health News](https://www.digitalhealthnews.com/tele-manas-helpline-crosses-42-lakh-calls-expands-mental-health-support-across-india). The 42 lakh and 47.75 lakh figures are the latest checked. The 23.8 lakh and 24 lakh figures conflict with them in time order, so treat them as older or unreliable.

### Inferences
- About 47.75 lakh calls over 4 years is roughly 3,000-3,500 calls a day (a Siasat headline cites 3,500 per day: [Siasat](https://www.siasat.com/tele-manas-mental-health-helpline-gets-3500-calls-per-day-centre-3034657)). This is small against India's need, so there is a large unserved band.

### Gaps
- UNKNOWN: the number 1-800-891-4416. It was not found in any fetched page. Verify at telemanas.mohfw.gov.in before using it in product.
- UNKNOWN: call volume by language, and any published API or integration guidance for third-party apps. None found. Assume referral by showing the number.
- UNKNOWN: whether Tele-MANAS allows apps to deep-link or embed it.

## Market: leading Indian apps, prices, models

### Takeaway
Wysa is the best-documented player: freemium AI chat plus paid premium and human coaching/therapy at high INR prices. Data on Amaha, Evolve, MindPeers, YourDOST and Sukoon was thin. Human sessions cost about INR 800-3,500.

### Cited Findings
- Wysa on Apple App Store India: Premium monthly INR 599, annual INR 3,749. Therapist access weekly INR 1,499, monthly INR 3,999, quarterly INR 7,200. 1:1 life coaching INR 2,399-2,449. Video therapy INR 1,499-8,900 by pack. Rating 4.8 from 2.2k ratings. Listed language: English. — [App Store India listing](https://apps.apple.com/in/app/wysa-mental-wellbeing-ai/id1166585565) (read 2026-11-15)
- Wysa has a Hindi app (launch article, date not captured). — [Outlook Business](https://www.outlookbusiness.com/companies/wysas-new-hindi-app-aims-to-democratise-mental-health-for-the-masses)
- Amaha: app is free to download with in-app purchases. Online sessions typically about INR 800-2,500 per Amaha's own Indore page. Comparison sites say INR 1,000-3,500+. Amaha says it does not provide free therapy sessions. — [Amaha Indore page](https://www.amahahealth.com/city-indore/therapist-psychologist-counsellor-in-indore/), [Amaha blog](https://www.amahahealth.com/blog/free-online-therapy-chat-counselling-india), [TherapyRoute 2026](https://www.therapyroute.com/article/how-much-does-therapy-cost-in-india-by-therapyroute)
- New AI entrants named in results: Menthra (Hindi, Hinglish, English, 30,000 beta users, vendor claim) and Open Ear (12 regional languages, vendor claim). — [Tribune India](https://www.tribuneindia.com/news/business/menthra-launches-in-india-to-build-the-emotional-wellbeing-infrastructure-the-world-has-not-yet-had-2-2/), [Open Ear](https://openear-cloud.pages.dev/solutions)

### Inferences
- The India price ladder is about free, then INR 599 a month for premium AI, then INR 1,500-4,000 for humans.

### Gaps
- UNKNOWN: Play Store download counts for all apps. The Play Store page could not be read by the fetch tool.
- UNKNOWN: Evolve, MindPeers, YourDOST, Sukoon prices, models and downloads. The search for them was rate limited and not retried.
- UNKNOWN: Amaha in-app subscription INR prices.

## Willingness to pay

### Takeaway
No reliable Calm or Headspace INR price was found. Wysa's INR 599 a month and INR 3,749 a year show what one AI player charges. Free or freemium is the norm for the AI-chat tier.

### Cited Findings
- Wysa Premium INR 599 a month, INR 3,749 a year. — [App Store India](https://apps.apple.com/in/app/wysa-mental-wellbeing-ai/id1166585565)
- A user review on the Headspace India App Store page mentions INR 899 a year. It is an unverified review, not an official price. — [Headspace App Store India](https://apps.apple.com/in/app/headspace-sleep-meditation/id493145008)
- Calm says its prices are localized, and in-app prices may differ from web prices. — [Calm support](https://support.calm.com/hc/en-us/articles/360008240934)
- Human therapy private sessions are commonly INR 800-3,000+. — [TherapyRoute 2026](https://www.therapyroute.com/article/how-much-does-therapy-cost-in-india-by-therapyroute)

### Inferences
- A price near or below the Wysa annual price (INR 3,749) is the likely ceiling for a pure AI companion. Test lower tiers.

### Gaps
- UNKNOWN: Calm India INR prices; verified Headspace India INR prices.
- UNKNOWN: any survey of Indian willingness to pay for wellness apps.
- UNKNOWN: conversion rate from free to paid in India.

## Devices and usage

### Takeaway
Android is about 93% of Indian mobile OS share in 2026. Android 15 and 16 are already about 46% combined. Data on RAM, data costs and language preference was not found from solid sources.

### Cited Findings
- Android about 92.9% (June 2026) and 92.3% (July 2026) of mobile and tablet OS share in India; iOS about 7%. — [StatCounter India OS share](https://gs.statcounter.com/os-market-share/mobile-tablet/india)
- Android versions in India, June 2026: Android 15 about 24%, Android 16 about 22%, Android 13 about 14%. — [StatCounter Android versions India](https://gs.statcounter.com/android-version-market-share/mobile-tablet/india)
- Tele-MANAS app supports English, Hindi and 10 regional languages (see above). — [BioSpectrum, 10 Oct 2025](https://biospectrumindia.com/news/16/26793/health-minister-launches-new-initiatives-for-tele-manas-app.html)
- Vendor claims only: Open Ear says 90% of users prefer vernacular (no method). Menthra supports Hinglish. A blog cites a KPMG figure that 90% of new internet users consume content in their native language. — [Open Ear](https://openear-cloud.pages.dev/solutions), [Menthra](https://www.tribuneindia.com/news/business/menthra-launches-in-india-to-build-the-emotional-wellbeing-infrastructure-the-world-has-not-yet-had-2-2/), [Aufait UX](https://www.aufaitux.com/blog/language-inclusivity-health-apps/)

### Inferences
- Support Android 13 and up, and likely older, since a large share is still on old versions.
- Hindi, Hinglish and Tamil are the sensible first languages after English. This is a design choice, not a measured finding.

### Gaps
- UNKNOWN: typical mid-range phone RAM in India (no source found).
- UNKNOWN: mobile data cost per GB in India (no source found).
- UNKNOWN: any independent data on language preference in mental-health apps.

## Regulation

### Takeaway
DPDP Rules were notified 13 Nov 2025 with phased dates. The main duties start 13 May 2027. The law has no special class for health data, but breach, security and consent rules apply. No AI-chatbot-specific rule for mental health was found. MeitY guidance is voluntary and sector-led.

### Cited Findings
- DPDP Rules phases: 13 Nov 2025 (Board and definitions); 13 Nov 2026 (consent manager registration); 13 May 2027 (notice and consent standards, fiduciary duties, children's data, data principal rights, cross-border rules, penalties). — [AZB & Partners, 19 Nov 2025](https://www.azbpartners.com/bank/update-indias-digital-personal-data-protection-framework-comes-into-effect/)
- Breach: a preliminary notice to the Data Protection Board without delay, a detailed update in 72 hours, and notice to affected people. CERT-In notice in 6 hours. — [AZB & Partners](https://www.azbpartners.com/bank/update-indias-digital-personal-data-protection-framework-comes-into-effect/)
- Security safeguards: encryption, masking or tokenisation, access controls, logs and monitoring, backups, one-year log retention, processor contracts. — [AZB & Partners](https://www.azbpartners.com/bank/update-indias-digital-personal-data-protection-framework-comes-into-effect/)
- Children (under 18) need verifiable parental consent. Clinical and mental health establishments and healthcare professionals are exempt only for health and child well-being processing. A consumer app is not clearly such an establishment. — [AZB & Partners](https://www.azbpartners.com/bank/update-indias-digital-personal-data-protection-framework-comes-into-effect/)
- MeitY India AI Governance Guidelines (5 Nov 2025): "Do No Harm" principle, 7 sutras, sectoral approach, no umbrella AI law planned, voluntary codes and self-certification. — [S.S. Rana](https://ssrana.in/articles/meity-unveils-india-ai-governance-guidelines/), [Khaitan ERGO, 11 Nov 2025](https://www.khaitanco.com/sites/default/files/2025-11/ERGO%20-%20India%20AI%20Governance%20Guidelines%20-%2011%20November%202025.pdf)
- ICMR Ethical Guidelines for AI in Healthcare and Biomedical Research: 10 patient-centric principles, informed consent and accountability. — [Down To Earth](https://www.downtoearth.org.in/health/icmr-releases-guidelines-for-artificial-intelligence-use-in-the-health-sector-88338) (release year 2023 per my background knowledge; not shown in the snippet)
- Mental Healthcare Act 2017 covers rights, professional registration and establishments. Commentary says it is inadequate for unregulated AI companions. Telemedicine Practice Guidelines 2020 and Telepsychiatry Operational Guidelines cover telepsychiatry. Commentary is divided on whether therapy bots are medical devices under CDSCO rules. — [NALSAR Tech Law Forum](https://techlawforum.nalsar.ac.in/the-artificial-intelligence-conundrum-balancing-innovation-and-protection-in-mental-healthcare/), [BJPsych International](https://www.cambridge.org/core/product/4B61B12BA5F14790CEC6214D2FAAD52E/core-reader)

### Inferences
- With an 18+ gate, the children's rules are lower risk, but the app needs an age gate. Verification duties for suspected minors are UNKNOWN.
- The safest position: market the app as wellness and self-care, not diagnosis or therapy. This avoids Mental Healthcare Act and device-rule exposure. Get legal advice to confirm.
- Build DPDP-grade controls now (consent notice, deletion, 72-hour breach plan), since duties start 13 May 2027.

### Gaps
- UNKNOWN: whether mental-health data is a special class under the Rules. None found. Assume it needs the highest care.
- UNKNOWN: penalty amounts (not in the sources read; the Act sets them).
- UNKNOWN: any MeitY or ICMR rule that targets AI mental-health chatbots.
- UNKNOWN: the original Rules text was not read.
