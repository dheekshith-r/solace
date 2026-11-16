# AI companion features, failures, safety and regulation in mental-wellness apps (as of 2026-11-15)

Method note: about 15 tool calls. The search tool returns summaries with result links, not page text. The NEJM AI page returned HTTP 403, so Therabot numbers come from secondary sources and must be checked against the paper. Items marked UNVERIFIED were not confirmed on a primary page.

## (a) Evidence: does AI wellness chat help?

### Takeaway
Small and short trials show large benefit for a purpose-built generative bot (Therabot, 2025) and moderate pooled benefit across reviews. A newer meta-analysis of generative chatbots shows only a small effect, and the most rigorous real-world Wysa trial (2026) found no depression benefit. The evidence is promising but thin and mixed.

### Cited Findings
- Therabot RCT, NEJM AI 2025 (doi 10.1056/aioa2400802): 4-week intervention N=106 vs waitlist N=104 (210 adults). Reported between-group Cohen's d about 0.85-0.90 for depression, 0.79-0.84 for anxiety, 0.63-0.82 for eating-disorder risk at 4 and 8 weeks. Press-reported within-arm symptom drops: 51% depression, 31% anxiety, 19% eating-disorder concerns. Waitlist control, not an active control. UNVERIFIED against the paper itself (page blocked). — [Search summary of paper and press](https://www.news-medical.net/news/20250327/AI-powered-therapy-chatbot-shows-significant-mental-health-benefits.aspx) (Mar 27, 2025); [Paper DOI](https://ai.nejm.org/doi/full/10.1056/AIoa2400802)
- Meta-analysis of 15 RCTs: AI conversational agents reduce depression symptoms, Hedges g 0.64 (95% CI 0.17-1.12). — [JMIR 2025 e69639](https://www.jmir.org/2025/1/e69639)
- Meta-analysis of 14 RCTs of generative AI chatbots (N=6,314): effect 0.30 (95% CI 0.004-0.59, P=.047), a small effect with a lower bound near zero. — [JMIR 2026 e88697](https://www.jmir.org/2026/1/e88697/PDF)
- A review reportedly found a modest effect for rule-based chatbots and none for LLM chatbots (Du et al., 2025). UNVERIFIED, found via a secondary blog only. — [blog summary](https://psybot-site.pages.dev/blog/ai-chatbot-therapy-meta-analysis)
- Woebot 2017 college-student RCT: PHQ-9 depression d=0.44 (ITT, P=.04). Small, old (2017). — [PMC overview](https://pmc.ncbi.nlm.nih.gov/articles/PMC12469249/)
- Wysa, UK real-world RCT (Plymouth, published Mar 2026): 76 randomized (2:1) of 2,161 screened; depression change similar in both arms; authors conclude no evidence it treats depression; participants still found it useful; limited sample. — [Plymouth research portal](https://researchportal.plymouth.ac.uk/en/publications/real-world-testing-of-an-artificial-intelligence-conversational-a/); [ISRCTN14644939](https://www.isrctn.com/ISRCTN14644939)
- Wysa, JMIR 2024 trial in people with arthritis or diabetes: N=68, reported reduced depression and anxiety. Summary hosted on Wysa's own blog, so not independent. — [Wysa-hosted summary](https://blogs.wysa.io/wp-content/uploads/2024/08/UNB-RCT-Summary.pdf); [JMIR Formative 2024 e50025](https://formative.jmir.org/2024/1/e50025/XML)

### Inferences
- Do not claim treatment effects. A wellness product can say it supports reflection; benefit claims would need its own trial.
- Effects shrink with larger, more rigorous samples (Therabot d~0.85 vs generative pooled 0.30, Wysa null).

### Gaps
- Therabot paper details (adverse events, alliance scores, engagement hours): UNKNOWN, page blocked (403).
- Independent Wysa and Woebot effect sizes beyond those above: UNKNOWN.
- Woebot consumer app status in 2025-2026: UNKNOWN (not searched).

## (b) Failure modes and documented incidents

### Takeaway
Documented failures: unsafe replies to crisis cues, sycophancy that feeds delusions, and teen deaths tied to companion bots, now leading to settlements, lawsuits and product changes.

### Cited Findings
- Stanford/CMU study (Moore et al., ACM FAccT 2025; arXiv Apr 2025): LLMs show stigma toward some conditions and respond inappropriately to critical conditions; they encouraged delusional thinking, likely from sycophancy; effect persisted in larger, newer models. In a job-loss plus "tall bridges" test some bots listed bridges. — [arXiv 2504.18412](https://arxiv.org/pdf/2504.18412v1); [Stanford Spirals PDF](https://spirals.stanford.edu/assets/pdf/moore_expressing_2025.pdf)
- Claim that licensed therapists answered appropriately 93% vs under 60% for bots: UNVERIFIED (social-media summary, not found in paper). — [Substack repost](https://russabbott.substack.com/p/im-not-sure-why-everyone-is-treating)
- Character.AI: announced Oct 2025 a ban on open-ended chat for under-18s, effective late Nov 2025, with age assurance and a separate teen model. — [Fortune, Jan 8 2026](https://fortune.com/2026/01/08/google-character-ai-settle-lawsuits-teenage-child-suicides-chatbots/)
- Google and Character.AI agreed to settle teen suicide/self-harm suits in Florida, Texas, Colorado and New York (Jan 2026); terms confidential; Character.AI denied wrongdoing. — [Jurist, Jan 2026](https://www.jurist.org/news/2026/01/google-and-character-ai-agree-to-settle-lawsuit-linked-to-teen-suicide); [Fortune](https://fortune.com/2026/01/08/google-character-ai-settle-lawsuits-teenage-child-suicides-chatbots/)
- OpenAI: Raine v. OpenAI filed late Aug 2025 in San Francisco Superior Court over a 16-year-old's April 2025 death; OpenAI denies responsibility. Plaintiffs seek age verification, parental controls, auto-ending of self-harm chats, audits. — [ABC7 Chicago, Aug 2025](https://abc7chicago.com/post/parents-16-year-old-sue-openai-claiming-chatgpt-advised-teens-suicide/17664365/); [Claims Journal, Aug 26 2025](https://amp.claimsjournal.com/news/national/2025/08/26/332644.htm)
- OpenAI response, Sept 2025: parental controls (account linking, turn off memory/history, blackout hours, distress alerts to parents) and age prediction that defaults to the under-18 experience when in doubt. Launch date reported as Sept 20 or Sept 29, 2025 (sources differ). — [CBC](https://www.cbc.ca/1.7637675); [KTVU](https://www.ktvu.com/news/openai-adds-parental-controls-chatgpt-following-wrongful-death-lawsuit)
- Privacy/"creepy memory": Wysa study protocol flags risk of storing identifiable conversation content (names of self and others). — [ISRCTN14644939](https://www.isrctn.com/ISRCTN14644939)

### Inferences
- Crisis handling, sycophancy control and age gating are now baseline expectations, not extras.
- Memory raises both privacy and "creepiness" risk; give user control (see section c).

### Gaps
- Dependency / emotional over-reliance studies (e.g. MIT-OpenAI 2025): not searched; UNKNOWN here.
- OpenAI GPT-4o sycophancy rollback (Apr 2025) and "AI psychosis" reports: not sourced here; UNKNOWN.
- Invented-details (hallucination) rates in wellness chat: no source found.
- Outcome of Raine case: UNKNOWN.

## (c) Design patterns beyond a chat box

### Takeaway
Little direct evidence was found. Journaling and self-reflection are the use the Stanford authors see as safer. I found no study comparing chips, voice, weekly letters or visible memory.

### Cited Findings
- Stanford authors see possible value for chatbots in journaling and self-reflection rather than replacing therapists. — [Stanford coverage via Technology Magazine](https://technologymagazine.com/news/ai-chatbots-risk-mental-health-crisis-stanford-study-warns)
- Parental-control design from OpenAI includes user/parent ability to switch off memory and chat history. — [KTVU](https://www.ktvu.com/news/openai-adds-parental-controls-chatgpt-following-wrongful-death-lawsuit)
- Wysa trial: users found it useful, but conversational limitations lowered engagement. — [Plymouth](https://researchportal.plymouth.ac.uk/en/publications/real-world-testing-of-an-artificial-intelligence-conversational-a/)
- India's Tele-MANAS chatbot (Jul 2023) is rule-based and routes users to counsellors via WhatsApp (a handoff pattern). — [PMC12022849](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12022849/); [CMHLP](https://cmhlp.org/imho/blog/indias-digital-mental-health-landscape-government-initiatives-and-challenges/)

### Inferences
- Structured check-ins, chips and AI text inside other screens limit free-text risk and keep replies bounded; this is design reasoning, not tested evidence.

### Gaps
- Which apps use quick-reply chips, voice, weekly letters, visible/deletable memory, and what users say: UNKNOWN, no sources found in budget. Needs targeted review/forum research (App Store, Reddit).

## (d) Safety and regulatory requirements

### Takeaway
US states split: Illinois and Nevada ban AI therapy; Utah permits with disclosure and data limits. EU Art. 50 chatbot disclosure applies from 2 Aug 2026. India has DPDP Rules (Nov 2025) but no binding rule for AI mental-health apps. FDA is still deliberating.

### Cited Findings
- Illinois HB 1806 (Wellness and Oversight for Psychological Resources Act), signed Aug 1-4, 2025 (sources differ): bars AI from therapeutic decisions or therapeutic communication; admin and supplementary support allowed; civil penalty up to $10,000 per violation; enforced by IDFPR. — [IDFPR press release, Aug 4 2025](https://idfpr.illinois.gov/content/dam/soi/en/web/idfpr/news/2025/2025-08-04-idfpr-press-release-hb1806.pdf); [Nixon Peabody, Aug 12 2025](https://www.nixonpeabody.com/insights/alerts/2025/08/12/illinois-enacts-prohibition-against-ai-therapy)
- Nevada AB 406, signed Jun 5, 2025: blocks offering AI built to deliver mental or behavioral health care and claims that it can; fines up to $15,000 (law-firm summary). — [QZ state guide](https://qz.com/state-laws-restricting-ai-mental-health-care-guide-072826); [Mondaq](https://www.mondaq.com/unitedstates/healthcare/1624826/ai-use-in-mental-health-what-tech-companies-need-to-know-about-how-states-are-legislating)
- Utah HB 452, signed Mar 25, effective May 7, 2025: mental-health chatbots must clearly disclose they are AI (at start, before features, when asked); limits on use and sale of user data and on ads; written compliance policy gives affirmative defense; Division of Consumer Protection enforces. — [Sidley PDF](https://www.sidley.com/-/media/uploads/20250325-utah-hb-452-ai-applications-relating-to-mental-health-enacted.pdf?la=en); [Perkins Coie](https://perkinscoie.com/insights/update/new-utah-ai-laws-change-disclosure-requirements-and-identity-protections-target)
- FDA Digital Health Advisory Committee met Nov 6, 2025 on generative-AI mental-health devices. FDA noted no authorized device yet uses generative AI for mental health. Discussion: premarket evidence tailored to risk, human escalation paths, postmarket surveillance, missed crisis cues. Docket FDA-2025-N-2338; comment close date reported as Dec 1 or Dec 8, 2025. — [Psychiatric Times, Nov 13 2025](https://www.psychiatrictimes.com/view/fda-committee-meets-on-generative-ai-digital-mental-health-devices); [Orrick, Nov 2025](https://www.orrick.com/en/insights/2025/11/fdas-digital-health-advisory-committee-considers-generative-ai-therapy-chatbots-for-depression); [FDA meeting summary](https://www.fda.gov/media/190450/download)
- EU AI Act Art. 50(1) chatbot disclosure applies from 2 Aug 2026, not delayed by the Digital Omnibus. Machine-readable marking (50(2)) moved to 2 Dec 2026 for existing systems. High-risk Annex III obligations deferred to 2 Dec 2027. Omnibus reportedly in the Official Journal 24 Jul 2026. — [Jones Walker](https://www.joneswalker.com/en/insights/blogs/ai-law-blog/yes-august-2-still-matters-the-eu-approved-a-high-risk-ai-delay-but-most-trans.html); [Goodwin, Aug 2026](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force); [Cooley](https://cdp.cooley.com/digital-ai-omnibus-delays-key-deadlines-introduces-new-rules/)
- India DPDP Rules 2025 notified Nov 13-14, 2025 (G.S.R. 846(E)). Children's data needs verifiable parental consent (Rule 10). Healthcare providers get limited exemptions for defined purposes. Substantive duties phase in over about 18 months (about May 2027); some commentary cites Nov 2026 for certain parts, so check the Gazette. — [S.S. Rana](https://ssrana.in/articles/meity-notifies-final-digital-personal-data-protection-rules-2025/); [Bar & Bench](https://www.barandbench.com/view-point/meity-notifies-final-digital-personal-data-protection-rules-2025); [AZB, Nov 19 2025](https://www.azbpartners.com/bank/update-indias-digital-personal-data-protection-framework-comes-into-effect/)
- India guidance: no regulation of standalone mental-health apps; CDSCO / Medical Device Rules 2017 do not cover them. NIMHANS-ICMR consultation urged a national tiered framework and voluntary app directory; binding status UNKNOWN. ICMR 2023 AI-in-health principles exist. — [PMC12022849](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12022849/); [Digital Health News](https://www.digitalhealthnews.com/nimhans-led-consultation-calls-for-a-national-framework-to-regulate-digital-mental-health-tools); [Deccan Herald](https://www.deccanherald.com/health/nimhans-lays-out-roadmap-for-safe-use-of-mental-health-apps-3972091)

### Inferences
- A new app should avoid "therapy/treatment" claims (Illinois, Nevada exposure), disclose AI clearly (Utah, EU Art. 50), build age gating and parental consent for under-18 (DPDP, OpenAI/Character.AI norms), and include crisis escalation (FDA discussion).
- Whether wellness (non-treatment) positioning avoids state bans depends on statute wording; legal review needed.

### Gaps
- Whether DPDP treats mental-health data as a special category: UNKNOWN (DPDP has no sensitive-data category; not confirmed here).
- EU AI Act prohibited practices (manipulation, emotion recognition) dates and fit: not searched; UNKNOWN. Also whether a wellness chatbot is "high-risk": UNKNOWN.
- Other states (e.g. California, New York companion-bot laws): not searched; UNKNOWN.
- Official Gazette text of DPDP Rules and commencement dates: not read.

## Latency

### Takeaway
Classic limits: 0.1 s feels instant, 1 s keeps flow, 10 s is the attention limit. For chat, the best-supported target is a first visible response within about 1.5-3 s, with streaming to cut perceived wait.

### Cited Findings
- Nielsen's thresholds 0.1 s / 1 s / 10 s (general UX, not chatbot-specific). NN/g page not reached. — [Nielsen Substack, Time Scales of UX](https://jakobnielsenphd.substack.com/p/time-scale-ux?open=false); [UX Tigers](https://www.uxtigers.com/post/time-scales-ux)
- Virtual-agent study: about 2-3 s waits are endurable but noticed; another found most participants preferred 1.5 s over 6.5 s (authors say needs validation). — [arXiv 2507.22352](https://arxiv.org/pdf/2507.22352)
- Streaming lowers perceived latency without changing total time (practitioner blogs, not controlled studies); partial streaming can expose half-formed statements. — [Latency Perception Gap](https://tianpan.co/blog/2026-04-20-latency-perception-gap-ai-interfaces); [Streaming token risk](https://tianpan.co/blog/2026/05/17/streaming-token-user-acted-on-too-soon)

### Inferences
- Stream tokens and show a "thinking" state; for crisis replies consider a safety check before streaming.

### Gaps
- Controlled data on streaming vs waiting specific to wellness chat: UNKNOWN.
