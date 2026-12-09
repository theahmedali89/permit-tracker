-- Permit Warden blog seed batch 5: 8 new posts (2026-12-09).
-- From permit-warden-new-features-blogs.zip (checked 2026-11-26, deployed 2026-12-09).
-- Images already live in public/blog/. Safe to re-run: ON CONFLICT (slug) DO NOTHING.
-- After running: purge .next/cache (pm2 stop, rm -rf .next/cache, pm2 start)
-- or /blog stays stale (ISR disk cache lesson, 2026-11-24).
INSERT INTO blog_posts (slug, title, excerpt, content, published, published_at, meta_title, meta_description, author, category, tags, featured_image) VALUES
('construction-noise-ordinance-hours', 'Construction Noise Ordinance Hours: What Time Can You Start Work in Your City? (2026)', 'There is no national start time for construction. One city lets you start at 7 a.m., another bans powered tools after 6 p.m., and one has no fixed hours at all. Here are the verified rules for six major cities, and how to check yours before you schedule a crew.', $$# Construction Noise Ordinance Hours: What Time Can You Start Work in Your City? (2026)

Ask ten contractors what time construction can legally start, and you will get ten different answers. There is no national rule. Construction noise ordinance hours are set city by city, and the same 7 a.m. start that is perfectly legal in one city can draw a fine in another. Every city rule below was checked against the city's own code or an official city publication on 25 November 2026. Where the official sources conflicted or a figure could not be confirmed, this guide says so instead of guessing.

## What Is a Construction Noise Ordinance?

A construction noise ordinance is the part of a city's municipal code that controls noise from building work. It sets permitted hours for noisy work, sets noise limits in decibels (dB or dBA), and names who enforces the rules and what the penalties are.

Two things catch contractors out. First, the hours rule and the decibel rule are separate: staying inside the permitted hours does not help if your equipment is louder than the cap, and staying under the cap does not help if you are working outside the hours. Second, the building permit does not set your work hours. A permit authorises the work; the noise ordinance decides when you can make the noise.

![Construction crew starting work at dawn on a residential street under city noise ordinance hours](/blog/construction-noise-ordinance-hours-1.webp)

## Construction Noise Ordinance Hours by City

| City | Weekday hours | Saturday | Sunday / holiday |
|---|---|---|---|
| New York, NY | 7:00 a.m. – 6:00 p.m. | Not permitted (except 1–2 family owner-occupied homes, 10 a.m. – 4 p.m.) | Not permitted (same narrow exception) |
| Los Angeles, CA | 7:00 a.m. – 9:00 p.m. | 8:00 a.m. – 6:00 p.m. | Not permitted (except the homeowner on their own single-family home) |
| Chicago, IL | 8:00 a.m. – 8:00 p.m. | 8:00 a.m. – 8:00 p.m. | 8:00 a.m. – 8:00 p.m. |
| Houston, TX | 7:00 a.m. – 8:00 p.m. (defence window, not a ban) | 7:00 a.m. – 8:00 p.m. (defence window) | 7:00 a.m. – 8:00 p.m. (defence window) |
| Austin, TX | No general construction-hours rule | No general construction-hours rule | No general construction-hours rule |
| Miami, FL | 7:00 a.m. – 7:00 p.m. (see conflict note) | 8:00 a.m. – 6:00 p.m. (see conflict note) | Not permitted |

### New York City: 7 a.m. to 6 p.m. weekdays

New York has the strictest weekday window of the six. Under Section 24-222 of the NYC Administrative Code, construction work is unlawful except on weekdays between 7 a.m. and 6 p.m. The only general exception is for alteration or repair of an existing one- or two-family owner-occupied dwelling (or a convent or rectory), allowed on Saturdays and Sundays between 10 a.m. and 4 p.m., provided the building is more than 300 feet from a house of worship. Weekend and night work otherwise needs an after-hours work authorisation under Section 24-223, issued by the agency that issued the construction permit. Every site must also have a construction noise mitigation plan before work begins (Section 24-220). Complaints go to NYC 311, and the Department of Environmental Protection enforces the Noise Code.

Enforcement technology is most visible here: in June 2026, attorney and commentator Steve Lehto covered NYC's noise cameras, which have issued millions of dollars in tickets. Those cameras target vehicle noise such as loud mufflers and horns, not construction sites, but they show where enforcement is heading.

### Los Angeles: the latest weekday finish, at 9 p.m.

Los Angeles gives contractors the longest weekday window of the six. Under Los Angeles Municipal Code Section 41.40, loud construction work is banned between 9 p.m. and 7 a.m. Monday through Friday, so permitted hours run 7 a.m. to 9 p.m. On Saturdays and national holidays, work near homes is limited to 8 a.m. to 6 p.m. On Sundays, no construction or repair work of any kind is allowed on or within 500 feet of residential land, except by an individual homeowner working on their own single-family dwelling. A separate equipment cap applies under LAMC Section 112.05: powered construction equipment operated within 500 feet of a residential zone may not exceed 75 dBA at 50 feet. The Department of Building and Safety publishes the permitted hours, and the LAPD Noise Enforcement Team handles complaints and variances. A contractor who knowingly and wilfully violates Section 41.40 commits a misdemeanor. Note the boundary: these are City of Los Angeles rules, while unincorporated Los Angeles County, including areas such as Altadena, has its own stricter county code.

### Chicago: 8 a.m. to 8 p.m., every day

Chicago is the simplest of the six, and the easiest to get wrong by assuming a weekend split that does not exist. Under Municipal Code of Chicago Section 8-32-140, fuel-powered or electric-powered construction, repair, or demolition equipment may not be used between 8 p.m. and 8 a.m. within 600 feet of a residential building or hospital, giving a permitted window of 8 a.m. to 8 p.m. every day of the week, including weekends and holidays. Emergency work and authorised public improvements are exempt. The 600-foot radius covers nearly a whole city block in most neighbourhoods, so almost any job near housing is affected. Section 8-32-090 separately caps stationary mechanical equipment such as HVAC units at 55 dB(A) at 100 feet (or 70 dB(A) at 10 feet) between 8 p.m. and 8 a.m. Chicago also has the steepest fines in this guide: under Section 8-32-140(d), a first violation carries $1,000 to $2,500, and a second within a year carries $2,500 to $5,000.

### Houston: no fixed ban, but a 7 a.m. to 8 p.m. defence window

Houston is the city most often misread. Chapter 30 of the Houston Code of Ordinances sets no fixed construction-hours ban. Instead, Section 30-16 gives contractors a defence: construction or demolition work done between 7 a.m. and 8 p.m. that does not exceed 85 dB(A) at the receiving residential property line is protected. Work before 7 a.m. or after 8 p.m. loses that defence, and the general noise limits still apply at all hours. Under Section 30-5, sound received at residential property is capped at 65 dB(A) during daytime hours (8 a.m. to 10 p.m.) and 58 dB(A) during nighttime hours (10:01 p.m. to 7:59 a.m.), with nonresidential property capped at 68 dB(A) at all times. The chapter was substantially rewritten in 2022, so guidance published before then may be out of date. Plan Houston jobs around the 7 a.m. to 8 p.m. window, and treat anything outside it as unprotected.

### Austin: no general construction-hours rule at all

Austin is the surprise of the six: Chapter 9-2 of the Austin Code of Ordinances sets no general permitted-hours schedule for construction work. Three rules still bind a contractor. First, Section 9-2-3 makes it an offence to make noise audible to an adjacent business or residence between 10:30 p.m. and 7 a.m. Second, machines that separate, gather, grade, load, or unload sand, rock, or gravel may not operate within 600 feet of a residence, church, hospital, hotel, or motel between 7 p.m. and 6 a.m. Third, concrete pours in the Central Business District within 600 feet of a sensitive site need an after-hours concrete permit under Sections 9-2-11 and 9-2-21 for work between 7 p.m. and 6 a.m. Violations of Chapter 9-2 are Class C misdemeanours, with a fine of up to $500 on conviction. Do not plan around a start time that does not exist: plan around the 10:30 p.m. audibility curfew, the 7 p.m. aggregate-machine cutoff, and the concrete permit.

### Miami: verified, but with a conflict you need to know about

Miami is the one city in this guide where the official sources do not agree. The newest official text is a City of Miami ordinance (File 17300, final action 9 October 2025) amending Section 36-6 of the City Code. It prohibits operating construction equipment that creates a noise disturbance at a residential district boundary between 7 p.m. and 7 a.m. Monday through Friday, from 7 p.m. Friday to 8 a.m. Saturday, from 6 p.m. Saturday to 7 a.m. Monday, and at any time on Sundays and holidays. That works out to permitted hours of 7 a.m. to 7 p.m. on weekdays and 8 a.m. to 6 p.m. on Saturdays, with no Sunday or holiday work. But two other official city sources say something different: the older Section 10-6 of the City Code prohibits construction before 7:30 a.m. or after 6 p.m. on weekdays, and before 9 a.m. or after 6 p.m. on Saturdays; and the city's construction noise waiver bulletin states that regular construction is allowed only between 8 a.m. and 6 p.m. Monday through Saturday, with work outside those hours needing a noise waiver applied for at least 15 business days ahead. Until the city reconciles these texts, treat Miami hours as unconfirmed for scheduling: confirm the current rule with the City of Miami Building Department and get any after-hours work covered by a written noise waiver before the crew arrives.

## Who Enforces the Rules, and What Happens If You Break Them?

Enforcement is local. In New York it is the DEP, reached through 311. In Los Angeles it is the LAPD Noise Enforcement Team for hours and the building department for equipment. In Chicago it is the city's environment and buildings inspectors. In Houston, complaints go through 311 to the Administration and Regulatory Affairs department. In Austin, complaints go through Austin 3-1-1. In Miami, the Building Department handles noise waivers and code enforcement handles violations. Neighbours are the usual trigger: most investigations start with a complaint, not a patrol, so keep the permit, any waiver, and the hours you are working to on site. The consequences escalate from a warning or citation to a fine, and repeat violations can bring a stop-work order or revocation of an after-hours waiver. Beyond the fine, the real cost is the schedule: a stop-work order on a Friday can cost a whole weekend, and a revoked waiver can force a reapplication that takes weeks.

![City noise ordinance comparison table showing legal construction hours in major US cities](/blog/construction-noise-ordinance-hours-2.webp)

## How to Check Your City's Construction Hours

Do not trust a blog, a forum answer, or a remembered rule from another city. Read the municipal code and record the section number: NYC 24-222, LA 41.40, Chicago 8-32-140, Houston Chapter 30, Austin Chapter 9-2, Miami Chapter 36. Then check the building department's own page, which often carries a plain-language summary of how the city actually enforces the rule. Call the permit desk before you bid and ask whether the hours are current, whether the job needs a noise waiver, and how far ahead to apply. Check the county as well as the city, since county rules can be stricter, and read the permit conditions, which can carry hour or noise conditions of their own. To check the six cities above quickly, use Permit Warden's free [noise ordinance lookup](/tools/noise-ordinance-lookup), which lists official construction hours and noise limits for 20 major US cities, with a dedicated page for each city, such as [New York](/tools/noise-ordinance/new-york-ny), [Los Angeles](/tools/noise-ordinance/los-angeles-ca), and [Chicago](/tools/noise-ordinance/chicago-il).

![Contractor checking permitted construction hours on a phone before scheduling weekend work](/blog/construction-noise-ordinance-hours-3.webp)

## Overnight and Weekend Work

Overnight and weekend work is never automatic. New York issues after-hours work authorisations with the construction permit. Los Angeles grants noise variances through the Board of Police Commissioners. Miami issues construction noise waivers, but overnight waivers are generally only considered for right-of-way work or emergencies. Every city in this guide exempts genuine emergency work, such as a gas leak or a water main break; a tight deadline is not an emergency. Several cities also carve out an exception for a homeowner working on their own home, which does not extend to a hired crew. And quiet work is not always exempt: Los Angeles bans "construction or repair work of any kind" near homes on Sundays, loud or not. Apply early: waivers and variances take days to weeks, and a Friday request for Saturday night work will almost always be refused.

Build the hours into the bid. A 7 a.m. to 6 p.m. window in New York is three hours shorter than the 7 a.m. to 9 p.m. window in Los Angeles, and that is a real difference in crew-days. Sequence noisy work inside the window and save quiet work for the edges of the day. Use the [permit timeline calculator](/tools/permit-timeline-calculator) to put the permit, the inspection, and the noise window on one schedule, and the [permit fee calculator](/tools/permit-fee-calculator) to estimate costs before you commit to a start date. [Permit Warden](https://permitwarden.com/signup) tracks permits, waivers, inspections, and renewals in one dashboard, with reminders before anything expires and direct links to 186 [AHJ](/ahj) portals.

## Frequently Asked Questions

### What time can construction start in the morning?

In New York, Los Angeles, Houston, and Miami, the earliest weekday start is 7 a.m. In Chicago it is 8 a.m. In Austin there is no general start time in the code, but noise audible next door is banned from 10:30 p.m. to 7 a.m., so 7 a.m. is the practical start. Always confirm the current rule for the job address.

### Can construction work on Sundays?

Usually not. New York, Los Angeles, and Miami all ban Sunday construction work, with narrow exceptions for a homeowner working on their own home. Chicago allows powered equipment on Sundays from 8 a.m. to 8 p.m. near homes. Houston and Austin have no Sunday-specific construction ban, but the general noise limits still apply.

### What is the fine for construction noise?

It varies widely. Chicago fines run $1,000 to $2,500 for a first construction-noise violation. Austin caps Chapter 9-2 fines at $500. Los Angeles treats a knowing and wilful violation as a misdemeanor. Fine amounts for New York, Houston, and Miami could not be confirmed from an official source at the time of writing, so this guide does not state them.

### Who do I call to report construction noise?

Use the city's non-emergency channel, not 911, unless there is a safety emergency. New York and Austin use 311. Los Angeles uses the LAPD Noise Enforcement Team. Houston routes complaints through 311. Miami complaints go to the Building Department or code enforcement.

### Do I need a permit to work outside the permitted hours?

In most cities, yes. New York requires an after-hours work authorisation, Los Angeles a noise variance, and Miami a construction noise waiver. Apply well ahead of the work, expect to notify nearby properties, and do not start until the authorisation is in hand.

### Does my building permit cover the noise hours?

No. A building permit authorises the work; the noise ordinance controls when the noise can happen. They are separate rules, enforced by different departments in some cities. A job can be fully permitted and still be fined for working at 6 a.m.

## Sources

- NYC Administrative Code, Title 24, Chapter 2, Sections 24-222 and 24-223, and NYC311, "Noise from Construction." Accessed 25 November 2026.
- Los Angeles Municipal Code, Sections 41.40 and 112.05; LAPD Noise Enforcement Team complaint form (revised October 2023); LA Department of Building and Safety, "Permitted Construction/Demolition Hours." Accessed 25 November 2026.
- Municipal Code of Chicago, Chapter 8-32, Sections 8-32-140 and 8-32-090 (American Legal Publishing, Code Library, current through 29 September 2026). Accessed 25 November 2026.
- Houston Code of Ordinances, Chapter 30, Sections 30-1, 30-5, and 30-16 (City of Houston Administration and Regulatory Affairs Department; Municode Library). Accessed 25 November 2026.
- Austin Code of Ordinances, Chapter 9-2, Sections 9-2-3 and 9-2-11/9-2-21. Accessed 25 November 2026.
- City of Miami Ordinance, File 17300 (amending City Code Section 36-6), final action 9 October 2025; City of Miami Code, Chapter 10, Section 10-6. Accessed 25 November 2026.

---

*Noise hours are the cheapest delay to avoid in construction. Check the code, confirm with the city, and [never let a permit or waiver deadline slip](https://permitwarden.com/signup).*$$, TRUE, NOW(), 'Construction Noise Ordinance Hours by City: Legal Start & Stop Times (2026)', 'Construction noise ordinance hours differ by city. Compare verified legal work hours for New York, Los Angeles, Chicago, Houston, Austin and Miami, plus fines, enforcement and how to check your city.', 'Permit Warden', 'Guides', ARRAY['noise ordinance', 'construction hours', 'quiet hours', 'permits'], '/blog/construction-noise-ordinance-hours-1.webp'),
('florida-hb-803-permit-exemption-explained-2026', 'Florida HB 803 Permit Exemption Explained (2026): Do I Need a Permit for Work Under $7,500?', 'Since July 1, 2026, Florida homeowners may not need a building permit for some minor single-family work under $7,500. Here is what HB 803 actually covers, what it never covers, and the written request you still have to file.', $$# Florida HB 803 Permit Exemption Explained (2026): Do I Need a Permit for Work Under $7,500?

If you own a single-family home in Florida, you may have heard the news: since July 1, 2026, some small home projects no longer need a building permit. The law behind it is Florida House Bill 803, and the headline number is $7,500.

But the headline is not the whole story. The exemption is narrow, it has five conditions, and it is not automatic. A cheap electrical job is still an electrical job. A cheap job in a flood zone is still a job in a flood zone. And in every case, you still have to ask — in writing — before you start work.

This guide explains what HB 803 actually says, what qualifies, what never qualifies, and how to check your project with the free [Permit Exemption Checker](/tools/permit-exemption-checker).

## What is Florida HB 803?

Florida House Bill 803 (CS/CS/HB 803, Chapter 2026-63, Laws of Florida) was signed on May 7, 2026 and took effect on July 1, 2026. It changed Florida Statute 553.79, the law that governs building permits.

The new rule says a local government must exempt an owner of a single-family dwelling — or the owner's contractor — from the requirement to obtain a building permit for work valued at less than $7,500 on the owner's property.

**Florida only.** This is a Florida law. No other state has a $7,500 rule like this one. If your project is outside Florida, the $7,500 number means nothing, and you should use the general check in the [Exemption Checker](/tools/permit-exemption-checker) instead, which only uses thresholds already verified for 20 cities.

![Single-family home in Florida with a small repair project underway](/blog/florida-hb-803-permit-exemption-explained-2026-1.webp)

## Do I need a permit? The five conditions

The exemption has five conditions, and all five must be true. Miss one, and a permit is required.

1. **Single-family home only.** The property must be a single-family dwelling. Duplexes, condos, apartments, and commercial properties do not qualify.
2. **Value under $7,500.** The work must be valued at less than $7,500. That value is the labour plus materials for the building portion of the work — not the total project cost including sub-trade work.
3. **No excluded trade.** The work must not be electrical, plumbing, structural, mechanical, or gas work. Any of those needs a permit at any value.
4. **Not in a flood hazard area.** The property must not be partially or entirely in a flood hazard area as defined by the Florida Building Code.
5. **Written request filed.** The owner or contractor must submit a written exemption request, with a copy of the contract or other documentation showing the nature and value of the work, to the local enforcement agency — before work begins.

If all five are true, the work is likely exempt. If any one is false, it is not.

## What work usually qualifies?

Florida cities publish their own guidance on what typically qualifies for exemption review. Cape Coral, Orange City, and Niceville list similar examples. These are city guidance, not a guarantee — the local enforcement agency decides each case.

Work that often qualifies, when every condition is met:

- Interior and exterior painting
- Replacement of flooring and tile, excluding shower pans, shower receptors, or wet-area waterproofing
- Baseboards, crown molding, and interior trim work
- Drywall replacement
- Cabinet replacement, when no plumbing or electrical work is involved
- Additional blown insulation in existing attic spaces
- Stucco or plaster repairs on masonry walls, where no structural components are altered
- Fence repairs or replacement not affecting structural foundations, posts, or vertical supports, under 6 feet high, and not part of a pool safety barrier (a zoning permit is still required for a new fence)
- Minor soffit repairs where overhangs are under 12 inches and no structural framing is modified
- Minor driveway or walkway flatwork repairs or replacement, where no drainage, accessibility, or structural components are modified
- Prefabricated storage units up to 6 feet long, 6 feet wide, and 6 feet high, with no electrical, plumbing, mechanical, or structural systems

## What work never qualifies?

Some work needs a permit whatever it costs. The statute excludes it, and Florida cities repeat the list in their guidance:

- Electrical work, including panel replacements and new circuits
- Plumbing work, including water heater replacement and fixture relocations
- Mechanical and HVAC work, including HVAC equipment replacement
- Gas work, including gas piping
- Structural work, including roof framing repairs, load-bearing wall alterations, and foundation work
- Roofing systems (per Cape Coral city guidance)
- Window or door installations that require structural modifications
- Any work on a property partially or entirely in a flood hazard area

A $2,000 electrical job is not exempt. A $500 water heater replacement is not exempt. The $7,500 number only matters for work that is already non-structural and outside the excluded trades.

## Can I split a project to stay under $7,500?

No. Florida law says a construction project may not be divided into more than one project to evade the $7,500 rule. Splitting a $9,000 job into two $4,500 jobs does not make either half exempt. The full project value counts.

![Contractor reviewing a written permit exemption request form](/blog/florida-hb-803-permit-exemption-explained-2026-2.webp)

## What about exactly $7,500?

This is the one honest uncertainty in the law, and it matters. The enrolled bill text says work valued at "less than $7,500". The Florida Senate bill summary says work "valued at $7,500 or less". Those two official sources disagree on whether exactly $7,500 qualifies.

Because of that disagreement, Permit Warden's [Exemption Checker](/tools/permit-exemption-checker) calls exactly $7,500 "not verified" and tells you to ask your local building department before starting work. At $7,499 the checker says exempt (if every other condition is met). At $7,501 it says permit required. At exactly $7,500, do not guess — ask in writing.

## The exemption is not automatic: how to file the written request

This is the step most people miss. HB 803 does not remove the permit requirement by itself. It requires the local government to exempt qualifying work — but only after a written request is filed and confirmed.

Here is how to file it:

1. **Write the request before work begins.** The owner or the owner's contractor submits a written request for exemption to the local enforcement agency. Do not start work first.
2. **Attach the contract or proof of value.** Include a copy of the contract or other documentation that shows the nature of the work and its value (labour plus materials for the building portion).
3. **Use your city's own form or portal.** Cities run their own process. Miami, Fort Lauderdale, Pompano Beach, Orange City, and others each publish their own exemption-request form or portal. Use the one for your city.
4. **Get the written confirmation.** Wait for the agency's written confirmation that the work is exempt. Some cities require the approval to be posted on site before work starts.
5. **Keep everything.** Keep the request, the confirmation, the contract, cost proof, scope, and photos. If a permit is later needed for related work, or the property is sold, you will need them.
6. **Remember what the exemption does not cover.** It exempts only the building permit. Zoning, engineering, and sub-trade permits still apply where required.

The Exemption Checker includes this list as a tick-off tracker, so you can mark each step done as you complete it.

## How to use the Permit Exemption Checker

The free [Permit Exemption Checker](/tools/permit-exemption-checker) asks five questions for a Florida project: property type, type of work, project value, flood hazard status, and whether the project was split. It then gives one of four answers, with the reason and the official source:

- **Likely exempt** — every condition is met, and the next steps are the written request.
- **Permit required** — one condition failed, and the answer names which one.
- **Not verified** — exactly $7,500, or a boundary the sources disagree on. Ask your building department.
- **Not verified yet** — for projects outside Florida with no verified threshold. Confirm with your AHJ.

For projects outside Florida, the checker covers sheds, fences, and pergolas in 20 verified cities, using the same data as Permit Warden's shed permit checker. For roof replacement, water heater replacement, and furnace installation, it answers "not verified yet" rather than guessing, because no verified exemption threshold exists for those projects in that data.

## HB 803 also changed how long a Florida permit lasts

Even when you do need a permit, HB 803 changed something useful. Since July 1, 2026, a building permit issued by a Florida local government for a single-family dwelling expires 1 year after issuance or on the effective date of the next edition of the Florida Building Code, whichever is later, unless the local government extends it.

There is a nuance worth knowing. Miami-Dade's June 30, 2026 memo explains that the 1-year period is the initial validity period when no work has taken place, and Florida Building Code 105.4.1 still makes a permit invalid if work has not commenced within 6 months of issuance, with validity extended 180 days after each approved inspection once work has started. So the 1-year rule is not a free year of inactivity — start the work, and keep the inspections coming.

If a permit is required for your project, [track it in Permit Warden](https://permitwarden.com/signup) so the expiry date and every inspection deadline are watched automatically.

![Florida building department office where exemption requests are filed](/blog/florida-hb-803-permit-exemption-explained-2026-3.webp)

## Outside Florida: what to do instead

No other state has a $7,500 rule. Outside Florida, the question "do I need a permit?" is answered city by city, project by project. Common shed cutoffs are 120 sq ft (Los Angeles, Houston, New York City) and 200 sq ft (Phoenix, Austin, Denver), but Jacksonville and Fort Worth require a permit for every shed, whatever the size.

Use the general check in the [Exemption Checker](/tools/permit-exemption-checker), find your local office in the [AHJ directory](/ahj), and confirm before you build. Where no verified rule exists, the checker says so — and that honesty is the point. A wrong "no permit needed" costs far more than a phone call to the building department.

## Frequently Asked Questions

### Does the $7,500 exemption apply outside Florida?

No. The $7,500 exemption is Florida law only — Florida Statute 553.79, added by HB 803, effective July 1, 2026. No other state has this rule.

### Is the exemption automatic once my project is under $7,500?

No. The owner or contractor must submit a written exemption request to the local enforcement agency, with a copy of the contract or other documentation showing the nature and value of the work, before work begins. The agency reviews it and confirms the exemption in writing.

### Does a project worth exactly $7,500 qualify?

That is not settled. The enrolled bill text says "less than $7,500", while the Florida Senate bill summary says "$7,500 or less". Ask your local building department before starting work at exactly $7,500.

### What work can never qualify, whatever the cost?

Electrical, plumbing, structural, mechanical, and gas work are excluded by the statute at any value. Roofing is also treated as permit-required on city guidance. Work on a property partially or entirely in a flood hazard area never qualifies either.

### Can I split a $9,000 project into two $4,500 projects to stay under the threshold?

No. Florida law says a construction project may not be divided into more than one project to evade the $7,500 rule. The full project value counts.

### Does the exemption cover zoning or other permits?

No. It exempts only the building permit. Zoning, engineering, and sub-trade permits still apply where required — for example, a new fence still needs a zoning permit in most Florida cities even if the building permit is exempt.

### How long is a Florida single-family permit valid now?

Since July 1, 2026, a building permit for a single-family dwelling expires 1 year after issuance or on the effective date of the next Florida Building Code edition, whichever is later, unless extended. The 1-year period is the initial validity period when no work has taken place; Florida Building Code 105.4.1 still makes a permit invalid if work has not commenced within 6 months, with validity extended 180 days after each approved inspection.

---

*The $7,500 number is real, but it is Florida only, and it is only one of five conditions. Check your project with the [free Permit Exemption Checker](/tools/permit-exemption-checker), file the written request, and [track every deadline in one place](https://permitwarden.com/signup).*$$, TRUE, NOW(), 'Florida HB 803 Permit Exemption Explained (2026) | Work Under $7,500', 'Florida HB 803 exempts some minor single-family work under $7,500 from a building permit — but only in Florida, and only with a written exemption request. Learn what qualifies, what never does, and how to check your project.', 'Permit Warden', 'Guides', ARRAY['Florida HB 803', 'permit exemption', 'Florida', 'permits'], '/blog/florida-hb-803-permit-exemption-explained-2026-1.webp'),
('california-adu-laws-2026', 'California ADU Laws 2026: What Changed, the New Permit Clocks, and How to Get Approved', 'California rewrote key parts of its ADU law for 2026. SB 543 gives your city 15 business days to say whether your application is complete and 60 days to decide it, or it is deemed approved. Here is what changed, what the clocks mean, and how to get your ADU permit without costly mistakes.', $$# California ADU Laws 2026: What Changed, the New Permit Clocks, and How to Get Approved

California ADU laws 2026 bring the biggest shake-up to backyard homes in years. If you own a house in California and you are thinking about building an accessory dwelling unit, a garage conversion, or a junior ADU inside your home, the rules that decide how fast your permit moves, what fees you pay, and what your city can demand from you changed on January 1, 2026.

The changes come from four bills signed in October 2025: Senate Bill 543, Senate Bill 9, Assembly Bill 1154, and Assembly Bill 462. A fifth bill, Assembly Bill 130, took effect earlier, on June 30, 2025, and limits what a homeowners association can charge you.

## What Is an ADU?

An accessory dwelling unit (ADU) is a second, self-contained home on the same lot as your main house, with its own kitchen, bathroom, sleeping area, and entrance. It can be a detached backyard cottage, an attached addition, or a garage conversion. A junior accessory dwelling unit (JADU) is smaller, no more than 500 square feet of interior livable space, and sits entirely inside your single-family home. The foundation of the law has not changed: your city must consider your application ministerially, applying objective standards and approving an application that meets them, without discretionary review or a public hearing. What changed in 2026 is how tightly the state holds cities to deadlines, fees, and their own ordinances.

![Detached backyard accessory dwelling unit behind a California single-family home](/blog/california-adu-laws-2026-1.webp)

## What Changed on January 1, 2026

| Bill | Chapter | Effective | What it does |
| --- | --- | --- | --- |
| SB 543 | Chapter 520, Statutes of 2025 | January 1, 2026 | New permit clocks, fee limits, size as interior livable space, sprinkler fix |
| SB 9 (2025) | Chapter 510, Statutes of 2025 | January 1, 2026 | A local ADU ordinance is null and void if the city misses its HCD deadlines |
| AB 1154 | Chapter 507, Statutes of 2025 | January 1, 2026 | JADU owner-occupancy only when the JADU shares a bathroom; no short-term rentals |
| AB 462 | Chapter 491, Statutes of 2025 | October 10, 2025 (urgency) | 60-day clock for coastal ADU permits; occupancy relief after an emergency |
| AB 130 | Chapter 22, Statutes of 2025 | June 30, 2025 | HOA restrictions cannot include fees |

Note that this SB 9 is the 2025 bill about ADU ordinances, not the 2021 SB 9 about lot splits and duplexes. Mixing up the two is one of the most common mistakes in online ADU guides.

## SB 543: The Bill That Does the Most

SB 543 is the most far-reaching of the 2026 updates. First, the clocks. When you submit an ADU or JADU application, the agency must determine whether it is complete and give you written notice no later than 15 business days after receiving it. If the application is incomplete, the notice must list the missing items and how to fix them. If the agency misses the deadline, the application is deemed complete. Once the application is complete, the agency must approve or deny it within 60 days, where a dwelling already exists on the lot. If it does neither, the application is deemed approved. The exceptions are narrow: if the ADU is filed together with an application for a new primary dwelling, the agency may wait until it decides the main house, and if you ask for a delay, the clock pauses.

Second, appeals. The agency must provide a written appeal process for an incomplete finding or a denial, and issue a final written decision no later than 60 business days after receiving your written appeal. A denial must come with written comments listing what is defective and how it can be fixed.

Third, fees and size. No impact fees may be charged on an ADU of 750 square feet of interior livable space or less, or on a JADU of 500 square feet of interior livable space or less. Above 750 square feet, any impact fee must be proportionate to the primary dwelling's square footage. Size limits now measure interior livable space, so wall thickness and low-ceiling attic areas no longer count. A design that is 760 square feet gross but 740 square feet of interior livable space is a different fee outcome, so confirm the number on the plans is interior livable space.

Fourth, sprinklers and ordinances. Fire sprinklers are not required for a JADU if the primary residence does not have them, and adding a JADU cannot trigger a sprinkler requirement. If a local agency fails to submit an adopted JADU ordinance to the California Department of Housing and Community Development (HCD) within 60 days, or fails to respond to HCD's findings within 30 days, the ordinance is null and void and the agency must apply only state ADU law.

## SB 9 (2025): The Enforcement Bill

Cities were already required to submit an adopted ADU ordinance to HCD within 60 days and respond to HCD's findings within 30 days, but there was no real penalty for ignoring those duties. SB 9 adds the penalty: miss either deadline and the ordinance is null and void, and the city must apply only state ADU law when permitting ADUs. If your city applies a local rule that conflicts with state ADU law, and the city never properly filed its ordinance with HCD, state law controls.

## AB 1154: Simpler Rules for Junior ADUs

AB 1154 changes two JADU rules. If your JADU shares sanitation facilities with the main house, owner-occupancy is required. If it has its own bathroom, owner-occupancy is not required. And a JADU can no longer be used as a short-term rental; if rented, it must be rented for longer than 30 days. Decide early whether your JADU will share a bathroom with the main house, because that one design choice now decides whether you must live on the property.

## AB 462: Coastal Permits and Emergency Rebuilding

AB 462 took effect October 10, 2025, as an urgency bill. In coastal zones, a local government or the California Coastal Commission, as applicable, must approve or deny a coastal development permit application for an ADU within 60 days of receiving a completed application. The coastal permit is still required; AB 462 puts a clock on the decision, it does not remove the permit. AB 462 also requires a local agency to issue a certificate of occupancy for an ADU built in a county under a state of emergency proclaimed by the Governor on or after February 1, 2025, even if the primary dwelling has not yet received its certificate of occupancy, so long as the requirements are met, including that the primary dwelling was substantially damaged or destroyed by the event named in the proclamation. For homeowners rebuilding after the Los Angeles wildfires, the ADU can be occupied before the main house is finished.

![Homeowner reviewing ADU permit application documents and a calendar showing the 15-day and 60-day deadlines](/blog/california-adu-laws-2026-2.webp)

## AB 130: Your HOA Cannot Charge You for the Privilege

AB 130, effective June 30, 2025, says that "reasonable restrictions" in HOA covenants, conditions, and restrictions cannot include any fees or other financial requirements. If your HOA demands a fee to approve your ADU, get the demand in writing and check it against Civil Code section 714.3 before you pay anything.

## What the New Clocks Mean in Practice

Day 0 is the day the city receives your application. By day 15 (business days), the city must tell you in writing whether your application is complete; if it says nothing, your application is deemed complete. Within 60 days of a complete application, the city must approve or deny it; if it does neither, the application is deemed approved. If you are denied or found incomplete, you can appeal in writing, and the city must give you a final written decision within 60 business days.

Business days are not calendar days, so count weekdays and skip public holidays. Use the [Permit Timeline Calculator](/tools/permit-timeline-calculator) to map the 15-day and 60-day deadlines onto real calendar dates. Keep proof of when you submitted and when the city confirmed completeness. And remember that "deemed approved" is a legal result, not a permit in your hand: if a deadline passes with no decision, put your claim in writing and ask for the permit to issue. Do not start construction on a deemed approval without written confirmation from the city.

## The Los Angeles ADU Permit Process, Step by Step

The same state clocks apply in Los Angeles. Every ADU in the City of Los Angeles needs a building permit from the Los Angeles Department of Building and Safety (LADBS), and an ADU that meets the objective standards is approved ministerially, without a discretionary planning hearing.

1. **Confirm what your lot allows.** Check zoning and overlays such as hillside area, Very High Fire Hazard Severity Zone, historic district, or methane zone status.
2. **Pick your ADU type.** Detached unit, attached addition, garage conversion, or JADU. The type drives size limits, fees, and whether sprinklers or parking come into play.
3. **Prepare your plans.** Architectural plans, structural drawings and calculations, and Title 24 energy compliance forms are the usual set. A pre-approved standard plan can shorten plan check, since only the site still needs review.
4. **Submit and start the clocks.** File with LADBS and keep your submission receipt; the 15-business-day completeness clock runs from receipt.
5. **Answer plan-check corrections.** Answer each correction completely and resubmit promptly; slow or partial answers are where most real-world delay happens.
6. **Clearances, permit issuance, inspections.** Other departments may need to clear the project, for example sewer availability, before the permit issues. Then build to the approved plans and schedule inspections.
7. **Certificate of occupancy.** No one can live in the ADU until the city issues a certificate of occupancy after the final inspection passes.

A note on Los Angeles specifics: several LA figures circulate online, including the largest ADU size allowed under the city's own ordinance, LADBS fee ranges, and typical total timelines. Those figures were NOT VERIFIED against official City of Los Angeles or LADBS pages in the research for this article, so they are not stated here as fact. Confirm size, height, setback, parking, and fee details for your parcel with LADBS and the Department of City Planning before you design or budget. Before you budget, run your numbers through the [Permit Fee Calculator](/tools/permit-fee-calculator): an ADU of 750 square feet of interior livable space or less pays no development impact fees, which can change whether to build bigger or stay small.

## Mistakes to Avoid

- **Designing to gross square footage instead of interior livable space.** The limits now measure interior livable space, and the fee outcome can turn on a few square feet.
- **Sharing a bathroom in a JADU.** Shared sanitation triggers the owner-occupancy requirement under AB 1154, and JADUs must be rented for longer than 30 days.
- **Assuming the coastal permit is gone.** AB 462 caps the decision at 60 days; it does not remove the coastal development permit.
- **Confusing the two SB 9s.** The 2025 SB 9 is about ADU ordinances and HCD filings; the 2021 SB 9 is about lot splits and duplexes.
- **Starting work on a verbal "deemed approved."** Get the city's written confirmation first.
- **Paying an HOA fee to approve your ADU.** AB 130 says HOA restrictions cannot include fees. Challenge it in writing before paying.
- **Letting corrections sit.** The 60-day clock helps you, but a slow response to plan-check corrections is the most common self-inflicted delay.

## How Permit Warden Tracking Helps

An ADU project has more deadlines than the two state clocks: plan-check resubmittals, clearance expirations, inspection scheduling, and the certificate of occupancy at the end. [Permit Warden](https://permitwarden.com/signup) tracks every permit and deadline in one dashboard, with automatic reminders before anything expires and direct links to 186 [AHJ](/ahj) portals for renewals and inspection scheduling.

## Frequently Asked Questions

### How fast must California approve my ADU permit in 2026?

Under SB 543, the agency must tell you within 15 business days whether your application is complete, then approve or deny a complete application within 60 days, where a dwelling already exists on the lot. Miss the first deadline and the application is deemed complete; miss the second and it is deemed approved.

### Do I pay impact fees on a small ADU in California?

No development impact fees may be charged on an ADU of 750 square feet of interior livable space or less, or on a JADU of 500 square feet of interior livable space or less. Larger ADUs pay impact fees proportionately to the primary dwelling's square footage. Plan-check and permit fees still apply.

### Can I build more than one ADU on my lot?

SB 543 specifies the number of allowable ADUs per lot under Government Code section 66323, and the combination allowed depends on your lot type and whether the units are detached, attached, converted, or junior ADUs. Confirm the combination for your lot with your local planning department before designing, because the details were NOT VERIFIED for every lot type in the research for this article.

### Do I have to live in the house if I build a JADU?

Only if the JADU shares sanitation facilities, such as a bathroom, with the main house. If the JADU has its own bathroom, AB 1154 says owner-occupancy is not required. JADUs also cannot be short-term rentals and must be rented for longer than 30 days.

### What changed for ADUs in the coastal zone?

Under AB 462, the local government or the Coastal Commission must approve or deny a coastal development permit for an ADU within 60 days of receiving a completed application. The coastal permit is still required; only the decision time is capped.

### Can my HOA charge me a fee for my ADU?

No. Under AB 130, HOA restrictions cannot include fees or other financial requirements. An HOA also cannot override state ADU law. Get any HOA demand in writing and check it against the statute before paying.

![Los Angeles street with single-family homes where ADUs can be built under California law](/blog/california-adu-laws-2026-3.webp)

## What We Could Not Verify

The figure of "12 new ADU laws" for 2026 was NOT VERIFIED: the HCD addendum to the ADU Handbook covers five bills (AB 1154, SB 9, SB 543, AB 462, and AB 130), and no official source found in this research confirmed a count of 12. Los Angeles-specific figures, including the largest ADU size under the city's own ordinance, height and setback numbers as LA rules, LADBS fee ranges, and typical LA approval timelines, were NOT VERIFIED against official City of Los Angeles or LADBS pages in this research and are therefore not stated as facts above. The exact combination of ADU types allowed on a single-family lot was NOT VERIFIED for every lot type. Claims made in online videos about the 2026 ADU laws were NOT VERIFIED against official sources and are not relied on here.

## Sources

All sources accessed November 25, 2026.

- California Department of Housing and Community Development, Addendum to Accessory Dwelling Unit Handbook, January 2026 (summarising AB 1154, SB 9, SB 543, AB 462, and AB 130). https://www.hcd.ca.gov/building-standards/adu/handbook
- California Department of Housing and Community Development, Accessory Dwelling Units. https://www.hcd.ca.gov/building-standards/adu
- California Legislative Information, Government Code section 66317 (ADU application completeness, 15 business days; 60-day decision; deemed complete and deemed approved; appeal within 60 business days), as amended by Stats. 2025, Ch. 520 (SB 543), effective January 1, 2026. https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66317
- California Legislative Information, Senate Bill 543 (2025-2026), Chapter 520, Statutes of 2025. https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB543
- California Legislative Information, Senate Bill 9 (2025-2026), Chapter 510, Statutes of 2025. https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB9
- California Legislative Information, Assembly Bill 462 (2025-2026), Chapter 491, Statutes of 2025 (urgency, effective October 10, 2025). https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB462
- California Legislative Information, Assembly Bill 1154 (2025-2026), Chapter 507, Statutes of 2025. https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1154

---

*California ADU laws 2026 reward homeowners who know the clocks. File a complete application, count the 15 business days, count the 60 days, and [never let a deadline slip](https://permitwarden.com/signup).*$$, TRUE, NOW(), 'California ADU Laws 2026: SB 543, SB 9, AB 462 & AB 1154 Explained', 'California ADU laws 2026 explained in plain language: SB 543''s 15-day completeness clock and 60-day approval deadline, SB 9, AB 462, AB 1154, fees, and the LA ADU permit process step by step.', 'Permit Warden', 'Guides', ARRAY['ADU', 'California ADU laws', 'accessory dwelling unit', 'permits'], '/blog/california-adu-laws-2026-1.webp'),
('solarapp-automated-solar-permitting', 'SolarAPP+ Solar Permitting: How Automated Permits Work for Installers (2026)', 'SolarAPP+ solar permitting replaces the manual plan review for standard residential rooftop solar with an automated code check. If the design passes, the permit is issued the same day. Here is how it works, who can use it, and where it stops.', $$# SolarAPP+ Solar Permitting: How Automated Permits Work for Installers (2026)

SolarAPP+ solar permitting is the fastest lane in residential solar. Instead of a plans examiner reading your submittal and sending corrections back days or weeks later, software checks the design against building, electrical, fire, and structural codes the moment you submit it. If the design passes, the permit is issued the same day.

For an installer, the permit stops being the bottleneck between the signed contract and the install crew. This guide explains what SolarAPP+ is, how it works, who can use it, what it costs, and what it does not cover.

## What Is SolarAPP+?

SolarAPP+ stands for Solar Automated Permit Processing Plus. It automates the plan review for residential rooftop solar photovoltaic (PV) systems and solar-plus-storage systems: a contractor enters the system design, the platform runs automated code-compliance checks, and a code-compliant application receives a permit instantly, along with an inspection checklist.

SolarAPP+ was developed by the National Renewable Energy Laboratory (NREL), now the National Laboratory of the Rockies (NLR), with funding from the U.S. Department of Energy (DOE). The DOE's Solar Energy Technologies Office funded the initial development in 2019, with follow-on funding bringing the total investment to more than $7 million. Today the SolarAPP Foundation, a nonprofit, manages the platform at no cost to local governments. Installers pay a small fee per project; the AHJ still collects its own permit fees. SolarAPP+ is not a design tool or an interconnection portal: it replaces the manual plan review for standard residential rooftop solar permits.

![Solar installer entering a residential rooftop solar design into the SolarAPP+ online platform](/blog/solarapp-automated-solar-permitting-1.webp)

## How SolarAPP+ Works

The platform is available 24 hours a day, 7 days a week. The workflow has five stages.

**1. Get verified.** SolarAPP+ is only available to licensed contractors. After registering, the installer submits business and city license information to the SolarAPP+ license verification team. Many AHJs also ask installers to complete training first: the "How to Use SolarAPP+ For Rooftop Solar Projects" training, developed by the Interstate Renewable Energy Council (IREC), takes about an hour, completed once, with a separate training for solar-plus-storage projects.

**2. Enter the system design.** The installer answers project questions as they go, entering roof details, panel type and count, inverter model, racking, electrical service details, and battery details where storage is included.

**3. Automated code check.** SolarAPP+ checks each entry against building, fire, and electrical safety codes, using the jurisdiction's adopted codes. If something is wrong, the platform flags it immediately and explains the correction needed, so the installer can fix it in the platform instead of waiting for a correction letter.

**4. Pay and receive the permit.** Once the design is approved, the installer pays the SolarAPP+ fee and any AHJ permit fees, and is issued a job card or permit plus an inspection checklist. In some jurisdictions SolarAPP+ issues the permit directly. In others, the installer files the SolarAPP+ approval document in the city's own permit portal with the approval number, pays the local fees, and the permit is issued right away.

**5. Install and inspect.** The inspector works from the SolarAPP+ inspection checklist, which verifies installation practices and adherence to the approved design. The checklist can be printed or opened by scanning the QR code on the approval document.

## Who Can Use SolarAPP+?

SolarAPP+ is built for standard, residential, roof-mounted systems. It covers detached one- and two-family dwellings, as well as townhomes up to three stories that have a separate means of egress and an individual utility production meter.

The electrical limits in the official SolarAPP+ help center are: a service rating of 400 amps or less; service disconnects and busbars rated 225 amps or less; PV systems of 38.4 kW or less, provided they meet certain installation characteristics; individual batteries of 20 kWh or less; and total energy storage of 80 kWh, depending on where the batteries are installed.

Out of scope are homeowner-installed, ground-mounted, multi-family, commercial, community and utility-scale, and ballasted systems, plus townhomes with roof penetrations within 4 feet of a fire-rated property line, live/work units, and mobile homes. A project outside the scope goes through the jurisdiction's traditional permitting process.

Individual jurisdictions can narrow the scope further, for example excluding flood hazard areas or historic properties, and some support only PV while others also support storage, main panel upgrades, or main breaker derates. Check the availability table for the specific jurisdiction.

## How to Check If a Jurisdiction Uses SolarAPP+

SolarAPP+ only works where the local building department has adopted it or is running a pilot. The official SolarAPP+ site publishes an interactive map and a searchable table of participating jurisdictions at gosolarapp.org. New jurisdictions join each week, according to the SolarAPP+ installer page. Permit Warden's [AHJ directory](/ahj) links to permit portals for 186 authorities having jurisdiction.

## How Fast Is It, Really?

The National Laboratory of the Rockies' SolarAPP+ Performance Review for 2024 data (January 2026) found: as of the end of 2024, 264 AHJs were fully adopting (215) or piloting (49) the platform across 13 states. In 2024, 861 installers submitted 37,393 permits through SolarAPP+, including 27,375 permits for PV-plus-storage systems. Nearly all SolarAPP+ permits were issued the same day as the application, compared with a median duration of 7 days for traditional permits. The median duration from application submission to passed inspection was 12 business days shorter than for traditionally permitted projects, saving roughly 31,300 hours of AHJ staff time in 2024.

Same-day issuance is the plan review step only. It does not include the time to schedule and pass the inspection, and it does not include utility interconnection, which is a separate process with its own timeline.

![Rooftop solar panels on a single-family home with a same-day solar permit issued](/blog/solarapp-automated-solar-permitting-2.webp)

## What Does SolarAPP+ Cost?

There are two separate costs. First, the SolarAPP+ administrative fee, paid by the installer. According to the official SolarAPP+ help center, last updated July 6, 2026, the current fees are $35 for a solar permit, $30 for add-on energy storage, and $30 for a storage-only permit. The first three revisions are free; subsequent revisions may incur an additional application fee. This fee is paid in addition to any permitting fees established by the AHJ.

Second, the AHJ's own permit fees, which vary by jurisdiction. Use the [permit fee calculator](/tools/permit-fee-calculator) to estimate the local side of the cost before you quote a job, because the SolarAPP+ fee is the smaller part of the total in most cities.

## What SolarAPP+ Does Not Cover

**It does not replace the inspection.** Every SolarAPP+ permit still needs a field inspection, and the inspector checks the installed system against the approved design and the inspection checklist.

**It does not handle utility interconnection.** SolarAPP+ does not grant permission to operate, and it does not replace the utility's interconnection agreement. Some jurisdictions make an approved interconnection agreement a prerequisite step; in Palo Alto, for example, the city requires one from the city utility before the residential SolarAPP+ permit step.

**It does not cover non-standard systems.** Ground-mounted arrays, commercial and multi-family projects, ballasted racking, homeowner-installed systems, and oversized systems all go through traditional review. Ineligible in SolarAPP+ does not mean rejected; it means a standard permit application.

**It does not remove local rules.** Fire setbacks, flood zone exclusions, and historic district rules still apply. SolarAPP+ checks the design against the jurisdiction's adopted codes, but it does not waive them.

**It does not track your deadlines.** SolarAPP+ issues the permit; it does not remind you when it expires or when the inspection is due.

## SolarAPP+ vs. Traditional Permitting

The standard is the same: a SolarAPP+ permit and a traditionally reviewed permit both have to meet the same codes. The difference is who does the checking, and when. SolarAPP+ review is automated and instant for compliant designs, with nearly all permits issued the same day in 2024, versus a median of 7 days for traditional review. SolarAPP+ is limited to licensed contractors and standard residential rooftop systems; traditional review covers any system, including complex and commercial work. Both routes still require an inspection, and both leave utility interconnection to the utility.

![Building inspector checking a rooftop solar installation against an inspection checklist](/blog/solarapp-automated-solar-permitting-3.webp)

## How Permit Warden Fits Alongside SolarAPP+

SolarAPP+ solves the plan review, not the rest of the permit's life. An installer running dozens of jobs across several AHJs still has to track each permit's expiry date, inspection window, revision, and utility interconnection step, and those deadlines live in different portals with different rules. Use the [permit timeline calculator](/tools/permit-timeline-calculator) to plan the full schedule around the SolarAPP+ permit, including inspection and interconnection. Then track every permit in one dashboard, with reminders before anything expires.

## Frequently Asked Questions

### Is SolarAPP+ really instant?

Yes, for a code-compliant, eligible system in a participating jurisdiction: nearly all SolarAPP+ permits were issued the same day in 2024, versus a median of 7 days traditionally. The permit is instant; the inspection and permission to operate are not.

### Does SolarAPP+ work in my city?

Only if your AHJ has adopted it or is piloting it. Check the interactive map and table on gosolarapp.org. New jurisdictions join each week.

### How much does SolarAPP+ cost an installer?

According to the official SolarAPP+ help center, last updated July 6, 2026, the fee is $35 for a solar permit, $30 for add-on energy storage, and $30 for a storage-only permit, with the first three revisions free. AHJ permit fees are separate and additional.

### Does SolarAPP+ cover batteries?

Yes, in participating jurisdictions. SolarAPP+ covers PV-plus-storage systems, and a separate storage-only option exists in some jurisdictions. The help center limits are 20 kWh for an individual battery and 80 kWh total storage, depending on where the batteries are installed. Not every AHJ has storage enabled.

---

## Sources

All sources below are official sources, accessed 25 November 2026. No third-party guide, vendor blog, or podcast was used as a source for a factual claim in this article.

- SolarAPP+ (SolarAPP Foundation), official homepage, gosolarapp.org — what SolarAPP+ is, how it works, free for local governments, and the map and table of participating jurisdictions. Accessed 25 November 2026.
- SolarAPP+ (SolarAPP Foundation), "SolarAPP+ for Installers," gosolarapp.org/installers — 24/7 availability, instant permit and inspection checklist, automated code checks, license verification, five-step installer process, new jurisdictions joining each week. Accessed 25 November 2026.
- SolarAPP+ Knowledge Base, "What types of systems are eligible for SolarAPP+ review?", help.gosolarapp.org/article/43 — eligible dwelling types, electrical limits (400A service, 225A disconnects and busbars, 38.4 kW, 20 kWh per battery, 80 kWh total storage), and the out-of-scope list. Last updated 16 October 2026; accessed 25 November 2026.
- SolarAPP+ Knowledge Base, "How much does SolarAPP+ cost an installer to use?", help.gosolarapp.org/article/75 — $35 solar permit, $30 add-on storage, $30 storage-only, first three revisions free, AHJ fees additional. Last updated 6 July 2026; accessed 25 November 2026.
- National Laboratory of the Rockies (formerly NREL), "SolarAPP+ Performance Review (2024 Data)," NLR/TP-6A20-95050, January 2026, via OSTI — 264 AHJs adopting or piloting at end of 2024 across 13 states, 37,393 permits in 2024 including 27,375 PV-plus-storage, nearly all permits same-day versus a median of 7 days traditionally, median 12 business days shorter to passed inspection, roughly 31,300 AHJ staff hours saved. Accessed 25 November 2026.
- U.S. Department of Energy, "EERE Success Story — SolarAPP+ Rips Red Tape Off Approval Process for Rooftop Solar Panels," energy.gov, published 1 December 2022, updated 14 May 2026 — SETO funded initial development in 2019, total investment over $7 million, free for cities and counties. Accessed 25 November 2026.
- City of Palo Alto, "Apply for a Residential SolarAPP+ Permit," paloalto.gov — licensed contractors only, 38.4 kW and 400A limits, and an approved utility interconnection agreement required as a prerequisite. Accessed 25 November 2026.
- City of Watsonville and City of Huntington Beach SolarAPP+ guidance pages, watsonville.gov and huntingtonbeachca.gov — IREC "How to Use SolarAPP+ For Rooftop Solar Projects" training (about one hour, completed once) and the separate solar-plus-storage training. Accessed 25 November 2026.

### Not verified

The following could not be verified from an official source on 25 November 2026 and are not stated as facts in this article:

- **Current total number of jurisdictions using SolarAPP+ in 2026: NOT VERIFIED.** The official homepage (gosolarapp.org, accessed 25 November 2026) shows a map and table of participating jurisdictions but no headline total in the text returned. Third-party guides cite conflicting figures (350+, 365, and 474), which disagree with each other. The only jurisdiction count stated here is the dated official one: 264 AHJs fully adopting (215) or piloting (49) across 13 states as of end of 2024, from the NLR Performance Review (2024 Data), January 2026.
- **The "$4,000 saved per project" claim: NOT VERIFIED.** This comes from the title of a podcast episode, "Can SolarAPP+ Cut Solar Costs by $4,000 Per Project?" (Watts Up Solar Podcast, May 2026). No official source found on 25 November 2026 confirms a $4,000 saving per project. It is a podcast claim, not a fact.
- **The three 2026 videos named in the brief: NOT VERIFIED.** "Simplifying Solar Permitting: An Introduction to SolarAPP+" (Clean Energy NH, May 2026), a SolarAPP+ channel video (March 2026), and the Watts Up Solar Podcast episode above (May 2026) were named in the assignment brief. Their URLs, exact publication dates, and contents were not independently verified on 25 November 2026, so no claims from them appear in this article.
- **Total permits issued to date in 2026: NOT VERIFIED.** The latest official total used here is 37,393 permits submitted in 2024. No official source found on 25 November 2026 gives a current cumulative total.
- **Revision count wording conflict: NOT VERIFIED as a single figure.** The official help center (updated 6 July 2026) says the first three revisions are free. The SolarAPP+ installer page says field edits allow free revisions "up to 2." This article uses the help center figure; the installer-page wording could not be reconciled from official sources on 25 November 2026.

---

*SolarAPP+ makes the permit the fastest part of a solar job. The rest of the job — the inspection, the interconnection, and the expiry dates — still needs tracking. [Start tracking your solar permits](https://permitwarden.com/signup) so a same-day permit never turns into a missed deadline.*$$, TRUE, NOW(), 'SolarAPP+ Solar Permitting: Instant Permits Explained for Installers (2026)', 'What is SolarAPP+ solar permitting? Learn how the automated platform issues same-day permits for residential rooftop solar, who can use it, what it costs, and what it does not cover.', 'Permit Warden', 'Guides', ARRAY['SolarAPP+', 'solar permits', 'automated permitting', 'solar'], '/blog/solarapp-automated-solar-permitting-1.webp'),
('plug-in-solar-legal-no-permit', 'Plug-In Solar No Permit: What the New Laws Actually Allow (2026)', 'Plug-in solar promises power from a balcony panel and a standard outlet, with no utility paperwork and no permit. The reality is narrower: four states have verified laws, each with watt limits, certification rules and an expiry date, and none of them covers a rooftop system.', $$# Plug-In Solar No Permit: What the New Laws Actually Allow (2026)

Plug-in solar no permit is the promise all over solar videos this autumn: buy a small kit, hang a panel on your balcony, plug it into a standard wall outlet, and watch your meter slow down. Two widely watched videos made the claim in plain terms: "Another US State Just Made Plug-In Solar Legal: No Permit, No Utility, No Landlord Veto" (The Electric Viking, September 2026, 90,927 views) and "Plug-In Solar Is Now Legal in California" (Home Solar with Victor, October 2026, 72,006 views). The headlines are real, but the shorthand is not the law. We checked the official law text: plug-in solar is legal in some states, under strict limits, for one specific kind of device.

## What Plug-In Solar Actually Is

Plug-in solar, also called balcony solar, is a small, movable kit: usually one to four panels plus a microinverter, which converts the panels' direct current into the 120-volt alternating current your home uses. Instead of being hardwired into your electrical panel, the kit connects through a standard wall outlet, and the power it makes offsets the electricity you are using at that moment: a fridge, a few lights, a window air conditioner.

It is not a rooftop system. A typical rooftop installation is 6,000 watts or more, permanently mounted and hardwired. A plug-in kit is capped far below that, and the laws treat it as a different thing entirely. Every verified state law uses nearly the same definition: the device must stay under a watt limit (1,200 watts in most states, higher in Colorado), connect through a standard outlet, offset your own use rather than sell power to the grid, meet the latest National Electrical Code, be certified as a complete plug-in system by UL or an equivalent nationally recognized testing laboratory, and shut itself off in a power outage so it cannot backfeed the grid while line workers repair it.

## "No Permit, No Utility, No Landlord Veto": Claim by Claim

**"No utility" is the claim the laws actually deliver.** In California, Utah, Maryland and Colorado, a qualifying plug-in device is exempt from the utility's interconnection requirements. The utility cannot demand an interconnection agreement, cannot require its approval before you install or use the device, and cannot charge you a fee for it. But "no utility" does not mean the utility never hears about it. California allows the utility to require a simple online registration giving the address, make, model and size of the device. Maryland requires customers to notify their electric company before installation and provide a certification of the device's safety features and maximum capacity. The honest version is: no utility approval and no utility fee, but you may still have to tell them.

**"No permit" is not verified.** None of the law texts we read says "no building permit." What the laws remove is the utility interconnection process. Local building and electrical codes are a separate matter, and the laws themselves say the device must meet the National Electrical Code and, in California, the California Electrical Code. Colorado's law makes this explicit: installation must follow fire code requirements and applicable building codes that pertain to health and safety. Before you buy anything, check with your city or county building department, not just your state law.

**"No landlord veto" is the weakest of the three.** California's SB 868 and Utah's HB 340 say nothing at all about landlords, leases or homeowners associations. They limit what the utility can do. They do not override a lease that bans items on a balcony, and they do not override HOA rules. If you rent, your lease still governs what you can attach to the building. Colorado is the exception we verified: its 2026 law says a person may not unreasonably prohibit the installation, use or operation of a portable-scale solar device, and a covenant that unreasonably prohibits it is unenforceable. That is a real protection, but it is one state's law, not a national rule.

## California: SB 868, the Plug and Play Solar Act

Governor Gavin Newsom signed Senate Bill 868, the Plug and Play Solar Act, on September 30, 2026. It was chaptered as Chapter 985, Statutes of 2026, and it takes effect on January 1, 2027. Under Public Utilities Code sections 8530 to 8532, a qualifying "portable solar generation device" is capped at 1,200 watts AC per dwelling, connects through a receptacle, offsets onsite use, meets the National and California Electrical Codes, is UL-certified as a plug-in PV system, and has a certified feature that stops it backfeeding the grid in an outage. It is exempt from all interconnection requirements, including any agreement. The utility cannot require approval or fees or demand extra equipment, but may require a simple online registration (address, make, model, size) that cannot require approval.

Two things deserve emphasis. First, the law does not take effect until January 1, 2027, so a kit bought in late 2026 is still governed by the old interconnection rules. Second, the exemption is temporary: it ends January 1, 2030, and from that date plug-in devices that do not meet the definition may not be sold in California.

![Small plug-in solar panels mounted on an apartment balcony railing with a microinverter cable](/blog/plug-in-solar-legal-no-permit-1.webp)

## Utah: The First State, HB 340

Utah went first. House Bill 340, the Solar Power Amendments, was signed on March 25, 2025 and took effect on May 7, 2025. It created the legal category every later state copied: the "portable solar generation device." Under Utah Code sections 54-15-102 and 54-15-601, a qualifying device is capped at 1,200 watts, connects through a standard 120-volt AC outlet, offsets part of the customer's electricity use, meets the latest National Electrical Code, and is certified by UL or an equivalent nationally recognized testing laboratory. It must shut off in a power outage. A qualifying device is exempt from Utah's interconnection requirements and is not part of the net metering program: power you do not use in the moment earns no credit. The utility may not require approval or fees or demand extra equipment. Utah's law has no sunset date, which makes it the most durable of the four laws we verified. It says nothing about landlords, HOAs or building permits.

![Homeowner plugging a certified plug-in solar microinverter into a standard outdoor wall outlet](/blog/plug-in-solar-legal-no-permit-2.webp)

## Maryland and Colorado

**Maryland** passed its plug-in solar rules in 2026 as part of House Bill 1532, the Utility RELIEF Act. The Maryland Public Service Commission's balcony solar page confirms the rules: a residential customer may install not more than one portable solar energy generating system per electric meter, the device must not supply more than 1,200 watts, and it must be certified by a nationally recognized testing laboratory such as UL. A device of 391 watts or less is exempt from listing provisions that would require alterations to the building's wiring or panels. The customer must notify the electric company before installation with a certification of the device's safety features and capacity. The utility cannot require approval or charge a fee, but if the device needs an automatic locking disconnect switch, the customer pays for it. We could not verify the law's effective date from an official source, so we do not state one.

**Colorado's** House Bill 26-1007 allows systems up to 1.92 kW AC (1,920 watts), the highest limit we verified anywhere. Systems of 391 watts or less can plug into a standard outlet and can generally be self-installed without permits, while systems between 391 and 1,920 watts require a special receptacle and a licensed electrician. No more than one system is allowed per residence. Members must notify the utility, but the utility cannot prohibit the system or charge for installing it, and systems are not eligible for net metering. Systems over 391 watts must meet the UL 3700 standard. The law bans unreasonable prohibitions, including through HOA covenants, and requires installation per fire code and building codes. The full provisions take effect on January 1, 2027.

## The Certification Catch

Here is the part the video titles leave out. In every state, the device must be certified as a complete plug-in system, not just have certified parts. A panel with a UL mark and an inverter with a UL mark is not the same as a certified plug-in solar system. The system-level standard is UL 3700, and it is new. The City of Provo, Utah, stated in guidance revised August 11, 2026 that as of that date no balcony solar systems had been UL certified, and warned that claims that marketed systems met HB 340 were false. La Plata Electric Association in Colorado said the same in summer 2026: no consumer product met UL 3700 yet, with updates expected by January 1, 2027. Check for whole-system UL 3700 certification before you buy, and keep the paperwork.

## What Still Needs a Permit

Plug-in solar laws carve out one narrow category. Everything outside it still follows the normal rules. **Rooftop solar** is a permanent, hardwired installation. It is not a portable solar generation device under any of these laws, so none of these exemptions apply. It still needs a building permit, an electrical permit and a utility interconnection agreement in most places. Our [solar permit guide](/solutions/solar) explains the standard process. **Anything over the watt limit** falls outside the exemption: 1,200 watts in California, Utah and Maryland, and 1,920 watts in Colorado. **A non-certified device** does not qualify, even if it is small; from January 1, 2030, non-compliant plug-in devices may not be sold in California at all. **Hardwired or permanently mounted systems** are not portable devices. **Structural work** is separate: mounting panels to a balcony railing, a roof or a facade can trigger building, fire or structural rules even when the connection is plug-in. Check with your local building department before you drill or bolt anything to the building.

If you are planning a larger project, use our [permit timeline calculator](/tools/permit-timeline-calculator) to see how long the standard process takes and the [permit fee calculator](/tools/permit-fee-calculator) to budget for it. Keeping every permit and deadline in one place is what [Permit Warden](https://permitwarden.com/signup) is built for, and our [AHJ directory](/ahj) links to 186 authorities having jurisdiction for renewals and inspection scheduling.

![Comparison of a small balcony plug-in solar kit and a full rooftop solar panel system](/blog/plug-in-solar-legal-no-permit-3.webp)

## How to Check Your State and Utility

First, find your state's law, not a video. Search your state legislature's site for "portable solar generation device" or "plug-in solar." If the only results are bills that were introduced but never passed, the law does not exist yet. Second, read the definition: check the watt limit, the certification requirement and the outage shutoff rule. If a kit fails any one of them, it does not qualify. Third, check the effective date and any sunset. California's law starts January 1, 2027 and its exemption ends January 1, 2030. Fourth, ask your utility in writing whether they require notification or registration, and keep the reply. Fifth, ask your building department whether a plug-in kit needs any local permit, and ask about HOA and lease rules separately.

## Frequently Asked Questions

### Is plug-in solar legal in California now?

Signed into law, but not yet in effect. Governor Newsom signed SB 868 on September 30, 2026, and it takes effect on January 1, 2027. Until then, existing interconnection rules still apply. The exemption then runs until January 1, 2030 unless lawmakers extend it.

### Do I need a permit for plug-in solar?

Not verified as a blanket rule. The state laws we checked remove utility interconnection requirements, not local building permits. Colorado's guidance says systems of 391 watts or less can generally be self-installed without permits, while larger systems need a licensed electrician and a special receptacle. Always check with your city or county building department.

### Can my landlord or HOA stop me from using plug-in solar?

In California, Utah and Maryland, we found no provision in the plug-in solar laws that overrides a lease or HOA rule, so the answer is likely yes unless another law protects you. Colorado is different: its law says HOAs and others may not unreasonably prohibit these devices, though reasonable restrictions are allowed. Check your lease and HOA rules separately.

### What is the watt limit for plug-in solar?

It depends on the state. California, Utah and Maryland cap qualifying devices at 1,200 watts. Colorado allows up to 1,920 watts. Anything above your state's limit is outside the exemption.


### Can I buy a certified plug-in solar kit today?

Probably not yet, as of late 2026. The City of Provo stated in August 2026 that no balcony solar system had been UL certified, and a Colorado utility said the same in summer 2026. Certification is for the whole system under UL 3700, not for individual parts. Verify whole-system certification before buying.

---

## Sources

All sources below are official: state legislature text, a state regulator, a city government, or a utility. All accessed November 25, 2026.

1. **California Legislative Information, SB 868 (2025–2026), Chapter 985, Statutes of 2026.** The Plug and Play Solar Act, signed September 30, 2026, effective January 1, 2027. Adds Public Utilities Code sections 8530–8532: 1,200-watt limit, UL certification, outage anti-backfeed feature, interconnection exemption until January 1, 2030, simple online registration only, sale ban on non-compliant devices from January 1, 2030.
2. **Utah State Legislature, H.B. 340 (2025), enrolled copy.** Signed March 25, 2025, effective May 7, 2025. Utah Code 54-15-102 and 54-15-601: 1,200-watt portable solar generation device, UL or equivalent certification, outage protection, exemption from interconnection and net metering, no utility approval or fees. https://le.utah.gov/~2025/bills/hbillenr/HB0340.pdf
3. **Maryland Public Service Commission, "Balcony Solar."** HB 1532 (2026), Public Utilities Article section 7–321: one system per meter, residential only, 1,200-watt maximum, NRTL certification, 391-watt listing threshold, mandatory utility notification, no utility approval or fees, possible disconnect switch at customer cost. https://psc.maryland.gov/regulated-utilities/electricity/renewable-energy/balcony-solar/
4. **Colorado General Assembly, HB 26-1007 (2026), bill text and enacted summary.** 1,920-watt limit, no utility approval, ban on unreasonable restrictions including HOA covenants, installation per fire code and building codes, PUC rule update by December 31, 2026.
5. **La Plata Electric Association, "What You Need to Know about Plug-in (or Balcony) Solar."** Utility guidance on HB 26-1007: 391-watt threshold for standard-outlet self-installation, licensed electrician and special receptacle above 391 watts, one system per residence, notification required, no net metering, UL 3700 above 391 watts, no consumer product met UL 3700 as of summer 2026. https://lpea.coop/what-you-need-know-about-plug-or-balcony-solar
6. **City of Provo, Utah, "Balcony Solar Website Summary" (revised August 11, 2026).** H.B. 340 requirements; as of that date, no balcony solar systems had been UL certified. https://www.provo.gov/DocumentCenter/View/10162

### What we could not verify

- **A "ten states" total.** Trackers list ten states, but we verified only four (Utah, Maryland, Colorado, California) against official sources. Maine, Virginia, Connecticut, Vermont, New Hampshire and New Jersey are NOT VERIFIED here.
- **New York.** The SUNNY Act passed the legislature in June 2026 but reportedly still awaited the governor's signature. NOT VERIFIED as law.
- **Maryland's effective date.** The Public Service Commission page confirms the law but does not state its effective date. NOT VERIFIED.
- **"No permit" as a blanket rule.** No law text we read exempts plug-in devices from local building permits. NOT VERIFIED.
- **"No landlord veto" in California, Utah or Maryland.** Those laws do not address landlords, leases or HOAs. NOT VERIFIED, except for Colorado's "unreasonable prohibition" rule, verified above.
- **Savings, payback or price claims** for plug-in kits, including any dollar-per-year figures in videos or social posts. NOT VERIFIED.
- **Availability of UL 3700-certified products** after summer 2026. The latest official statements we found said no consumer product had yet met the standard. NOT VERIFIED as changed.

*Plug-in solar is a real, legal option in four verified states, but only for a small, certified device, only within a watt limit, and only if you also clear your lease, your HOA and your local building department. Check the law, check the certification, then buy the kit.*$$, TRUE, NOW(), 'Plug-In Solar No Permit: Where It Is Legal and What the Law Really Says (2026)', 'Plug-in solar no permit sounds simple, but the rules differ by state. Learn what California SB 868, Utah HB 340, Maryland and Colorado actually allow, the watt limits, and what still needs a permit.', 'Permit Warden', 'Guides', ARRAY['plug-in solar', 'balcony solar', 'solar permits', 'permits'], '/blog/plug-in-solar-legal-no-permit-1.webp'),
('after-the-fact-permit-guide', 'After-the-Fact Permit in Florida: How to Legalise Unpermitted Work (2026)', 'Built without a permit in Florida? An after-the-fact permit is how you legalise the work — but it costs more, takes longer, and does not guarantee approval. Here is the process, the penalties, and what to do first.', $$# After-the-Fact Permit in Florida: How to Legalise Unpermitted Work (2026)

An **after-the-fact permit** is a building permit you apply for after the work has already started or finished without one. In Florida, it is the standard way to legalise unpermitted construction: a room addition built without approval, a garage turned into a bedroom, or a roof replaced without a permit.

It is not a shortcut. Filing late does not automatically make the work legal. Your local building department still has to be satisfied that the finished work meets the Florida Building Code as it stands today. If it does not, you may have to open walls, change the work, or remove it.

## What Is an After-the-Fact Permit?

Under Florida Statute 553.79, it is unlawful to construct, alter, repair, or demolish a building without first getting a permit from the appropriate enforcing agency. The Florida Building Code is enforced locally, so your city or county building department reviews plans, issues permits, and carries out inspections.

An after-the-fact permit, sometimes called a retroactive permit, is a normal permit application filed late. The key difference is that the inspector cannot see inside finished walls, so these applications usually need more proof, such as sealed as-built drawings and an engineer's letter. There is no single statewide process: each city and county sets its own form, fees, and penalties, so confirm the details with your own authority having jurisdiction (AHJ).

![Building inspector posting a red stop-work notice on a Florida home with unpermitted construction](/blog/after-the-fact-permit-guide-1.webp)

## When Do You Need One?

You need one when work that required a permit was done without one, and the work is still there: room additions, garage conversions, enclosed patios, removing a load-bearing wall, roof replacement, panel upgrades, moving a bathroom, and installing air conditioning. In South Florida, impact windows and doors must also carry a Miami-Dade Notice of Acceptance or Florida Product Approval.

Painting or swapping a light fixture usually needs no permit. But if the work changed the structure, the electrical, plumbing, or mechanical systems, or the use of a space, assume a permit was required. You also need one if you bought a house and later found the previous owner did unpermitted work: the violation stays with the property, not with the person who did it, so a permit-history check matters before you buy.

## How the Process Works

**1. Stop the work and find the right jurisdiction.** If work is still going on, stop it, then confirm whether your city or county has jurisdiction; filing with the wrong office wastes time and fees. Find your department through the [AHJ directory](/ahj).

**2. Pull the permit and violation history.** Get the full record: open, expired, or voided permits, any Notice of Violation, stop-work order, or recorded lien. This tells you whether you need a fresh after-the-fact permit, a renewal, or a contractor change-out.

**3. Document the existing work.** Photograph every room, the exterior, the roof, and the electrical panel. Keep receipts, product labels, old plans, and product approval numbers for windows or doors replaced.

**4. Get as-built drawings and, if needed, an engineer.** The city needs drawings showing the work as actually built, usually prepared by a Florida-licensed architect or engineer. For structural or hidden work, the city may also require an engineer's letter stating it complies with the Florida Building Code. St. Lucie County states that a third-party engineering analysis for concealed work may be required at your cost.

**5. File the application.** Submit the application, as-built drawings, site plan or survey, product approvals, and contractor licence information, clearly labelled as after-the-fact. An incomplete package is the most common cause of delay: the review clock does not start until the application is complete.

**6. Plan review, corrections, and inspections.** Reviewers check the drawings against the current Florida Building Code, not the code in force when the work was done. If they find problems, they issue corrections and you resubmit. Once issued, the inspector may ask you to open walls so hidden work can be seen.

**7. Close it out in writing.** The job is not finished until you have the final inspection approval or certificate of completion, and any stop-work order or violation has been released in writing.

## Timeline: How Long Does It Take?

There is no published statewide timeline for after-the-fact permits, and no Florida city or county we checked publishes one. **NOT VERIFIED: a standard after-the-fact timeline.**

What is verified is the statutory decision deadline for a complete application. Under Florida Statute 553.792, a local government must approve, approve with conditions, or deny it within 30 business days for most residential work on a structure under 7,500 square feet, and within 60 business days for larger structures, small commercial buildings, and multifamily projects up to 50 units. Small jobs on an existing single-family home valued under $15,000 have a 5-business-day deadline, and the city must tell you within 5 business days what is missing if your application is incomplete.

Those deadlines cover the decision only, not preparing drawings, hiring an engineer, answering corrections, or fixing failed work. In practice, expect several weeks to several months from first filing to final approval. Use the [permit timeline calculator](/tools/permit-timeline-calculator) to plan around the deadlines. Once issued, St. Lucie County states a permit becomes null and void if no inspection is requested within 180 days.

![As-built architectural drawings and permit application documents for an after-the-fact permit in Florida](/blog/after-the-fact-permit-guide-2.webp)

## What Does It Cost?

The total is the normal permit fee, plus a penalty, plus professional fees, and it varies by jurisdiction. **NOT VERIFIED: any single statewide cost or fee total for an after-the-fact permit.** Confirm the fee schedule with your AHJ before you budget.

What official sources confirm is the penalty pattern: several Florida jurisdictions charge double the normal permit fee. St. Lucie County states the fee is double for an after-the-fact permit. Miami Beach charges $100 plus a double fee, with higher amounts for later offences. Miami Lakes charges an additional 100% of the usual fee, plus $100. Miami-Dade County's environmental schedule charges 100% of the original fee, plus $100 per notice of violation.

On top of that, expect to pay for as-built drawings, an engineer's assessment, opening of walls, reinspection fees, and remedial work. Use the [permit fee calculator](/tools/permit-fee-calculator) to estimate the base fee, then add your jurisdiction's penalty and professional costs.

## Risks of Getting Caught

**Stop-work orders.** The usual first step is a stop-work order, the red tag posted on the door or job site. All work on the cited scope must stop, and filing an after-the-fact application does not automatically lift the order; you need written clearance before resuming.

**Daily fines and liens.** Under Florida Statute 162.09, a code enforcement board may fine up to $250 per day for a first violation and up to $500 per day for a repeat violation, plus repair costs. Larger jurisdictions can allow higher fines by ordinance, up to $5,000 per violation if it is irreparable. Unpaid fines can become a lien; St. Lucie County warns that an unresolved Notice of Violation can result in fines and a lien.

**Resale problems.** An open violation is public record. Under Florida Statute 162.09, a recorded code enforcement order constitutes notice to subsequent purchasers, so a buyer, appraiser, or lender may require the work to be legalised before closing. Miami-Dade County's recertification guidance adds that unpermitted additions must be identified, and legalising them is a prerequisite to a successful recertification.

**Insurance.** **NOT VERIFIED: whether an insurer will deny a claim or cancel a policy because of unpermitted work.** Ask your insurer directly.

## How Do Cities Catch Unpermitted Work?

Cities do not need to catch you in the act. The City of Tampa's official page on reporting construction violations says the city monitors construction, residents can check whether a permit was obtained through the city's Accela system, and anyone can submit a complaint. Tampa does not accept anonymous code complaints; the complainant's name and address are required.

Unpermitted work also surfaces through neighbour complaints, routine inspections, permit-history checks at sale, refinancing, appraisal, or recertification, and follow-on permits, when a reviewer notices an earlier addition while processing a new application. One claim often repeated online is that cities use Google Earth and Street View history to spot unpermitted additions, from "The Cost of Evading Permits" by Ross Paller (20 July 2026). **NOT VERIFIED: no official Florida city or county source we checked states that it uses Google Earth or Street View history to detect unpermitted work.**

![Florida homeowner reviewing a completed after-the-fact permit and final inspection approval](/blog/after-the-fact-permit-guide-3.webp)

## How to Track an After-the-Fact Permit in Permit Warden

An after-the-fact permit has more moving parts than a standard permit: the violation notice, drawings, application, corrections, inspections, and written release, each with its own deadline. Note that most work can be brought into compliance, but work that violates zoning may need a variance or removal. [Permit Warden](https://permitwarden.com/signup) tracks the permit, its deadlines, and its inspection steps in one place, with reminders before anything expires and direct links to your [AHJ](/ahj) portal.

## Frequently Asked Questions

### Is an after-the-fact permit the same as a regular building permit, and how much is the penalty?

It is the same kind of permit, filed late. The review is harder because the work is already covered up, and most jurisdictions add a penalty fee. There is no statewide amount: St. Lucie County, Miami Beach, and Miami Lakes all charge double the normal permit fee, plus $100 in the Miami-area examples. Your jurisdiction's fee schedule is the only authoritative number.

### Can I sell a house with unpermitted work, and will I have to tear it out?

You can list it, but a recorded code enforcement order serves as notice to buyers, and a buyer, appraiser, or lender may require the work to be legalised before closing. Tear-out is only needed if the work cannot be brought up to code or violates zoning.

### How long does it take, and what happens if I do nothing?

No official statewide timeline exists. For a complete application, Florida Statute 553.792 requires a decision within 30 business days for most residential work under 7,500 square feet, and 60 business days for larger projects; drawings, corrections, and inspections add weeks or months. Doing nothing does not remove the risk: daily fines can reach $250 for a first violation and $500 for a repeat violation under Florida Statute 162.09, and unpaid fines can become a lien.

## Sources

All sources accessed 25 November 2026. Only official sources are used for factual claims in this guide.

1. Florida Statute 553.79, Permits; applications; issuance; inspections — it is unlawful to construct, alter, repair, or demolish a building without first obtaining a permit. Florida Senate, Online Sunshine: https://flsenate.gov/Laws/Statutes/2016/0553.79
2. Florida Statute 553.792, Building permit application to local government — 5-business-day notice of missing information; decision within 30 business days for most residential work under 7,500 sq. ft., 60 business days for larger structures and small commercial; 5 business days for small single-family jobs under $15,000. Florida Legislature, Online Sunshine: https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&Search_String&URL=0500-0599%2F0553%2FSections%2F0553.792.html
3. Florida Statute 162.09, Administrative fines; costs of repair; liens — fines up to $250 per day for a first violation, $500 per day for a repeat violation, up to $5,000 per violation if irreparable; recorded orders constitute notice to subsequent purchasers. Florida Legislature, Online Sunshine: http://www.leg.state.fl.us:443/Statutes/index.cfm/Ch0860/index.cfm?App_mode=Display_Statute&Search_String=&URL=0100-0199/0162/Sections/0162.09.html
4. St. Lucie County, Building FAQs — fee is double for an after-the-fact permit; third-party engineering analysis for concealed work may be required at your cost; unresolved Notice of Violation can result in fines and a lien; permits expire if no inspection is requested within 180 days. https://www.stlucieco.gov/departments-and-services/planning-and-development-services/permitting-zoning/building-faq-s
5. City of Miami Beach, Ordinance No. 92-2796, Section 8-3 — $100 plus a double permit fee when work begins before a permit is obtained; higher amounts for second and later offences. https://docmgmt.miamibeachfl.gov/WebLink/DocView.aspx?id=4333&dbid=0&repo=CityClerk
6. Town of Miami Lakes, Building Department Fee Schedule (10/1/2020) — additional fee of 100% of the usual permit fee plus $100 when work begins before a permit is obtained, per Miami-Dade County Code Ch. 8, Sec. 8-12(c). https://www.miamilakes-fl.gov/wp-content/uploads/2023/09/Building-Department-FEE-SCHEDULE.pdf
7. Miami-Dade County, Implementing Order 4-42, Fee Schedule for Regulatory and Economic Resources — after-the-fact plan reviews: penalty of 100% of the original fee plus $100 administrative enforcement costs per notice of violation. https://www.miamidade.gov/permits/library/fees/schedule-environmental.pdf
8. City of Tampa, Reporting a Construction Violation — the city monitors construction; permit status can be checked in Accela; complaints require the complainant's name and address under F.S. 162.06(1)(b) and 162.21(3)(b). https://www.tampa.gov/construction-services/report-work-without-permit
9. City of Miami, Building Department, Understanding the New Permitting Rules per Section 553.792 F.S. — 30-business-day timeline for residential dwellings under 7,500 sq. ft., 60 business days for larger dwellings and small non-residential buildings; 5-day prescreen notice. https://www.miami.gov/files/assets/public/v/1/document-resources/pdf-docs/building/short-training-slides-2024-v_02_externalupdates-section-553.792_florida_statutes_final_remediated.pdf
10. Miami-Dade County, General Considerations and Guidelines: Scope of Structural Inspection — unpermitted additions must be identified in a recertification report, and legalising an unpermitted addition is a prerequisite to a successful recertification. https://miamidade.gov/resources/economy/permits/documents/structural-recertification.pdf

### Videos referenced (not official sources)

- "After-the-Fact Permit Timeline in Florida | How Long Does It Take?" — 4Pt PunchList, June 2026, 1,303 views. No timeline was taken from this video; the guide uses Florida Statute 553.792 instead.
- "How Much Does an After-the-Fact Permit Cost?" — 4Pt PunchList, June 2026, 1,675 views. No cost figure was taken from this video; the guide uses official fee schedules instead.
- "The Cost of Evading Permits" — Ross Paller, 20 July 2026, 62,248 views. Cited only for the claim that cities may use Google Earth / Street View history to detect unpermitted work; that claim is marked NOT VERIFIED above because no official source confirms it.

### NOT VERIFIED — do not treat as fact

- A standard after-the-fact permit timeline in Florida. No city or county publishes one; only the statutory decision deadlines in F.S. 553.792 are verified.
- Any single statewide total cost for an after-the-fact permit. Only the double-fee penalty pattern in specific jurisdictions is verified; the total depends on the local fee schedule, drawings, engineering, and remedial work.
- Whether an insurer will deny a claim or cancel a policy because of unpermitted work. No official source found.
- That Florida cities use Google Earth or Street View history to detect unpermitted work. Claimed in a YouTube video only; no official source found.
- A specific dollar amount for an after-the-fact permit in Tampa, Orlando, or Broward County. No official after-the-fact fee figure for those jurisdictions was found in this research; confirm with the local AHJ.

---

*Unpermitted work is fixable, but it is never free. File the after-the-fact permit, prove the work meets code, and [get the written release](https://permitwarden.com/signup) — before a fine, a lien, or a buyer finds it first.*$$, TRUE, NOW(), 'After-the-Fact Permit in Florida: Cost, Timeline & How to Legalise Unpermitted Work (2026)', 'What is an after-the-fact permit in Florida? Learn when you need one, the step-by-step process, double-fee penalties, timeline, documents, and risks of unpermitted work.', 'Permit Warden', 'Guides', ARRAY['after-the-fact permits', 'unpermitted work', 'Florida', 'permits'], '/blog/after-the-fact-permit-guide-1.webp'),
('counties-build-without-permit', 'Counties Where You Can Build Without a Permit: What ''No Permit'' Really Means (2026)', 'A few US counties really do let you build a home with no county building permit — but that is not the same as no rules at all. Here are the counties we verified from official sources, what still applies in each one, and how to check your own county before you buy land.', $$# Counties Where You Can Build Without a Permit: What "No Permit" Really Means (2026)

Search for counties build without permit and you will find bold claims: whole counties where you can build a house with no permission, no inspections, and no paperwork. Some of those claims are true. Many are exaggerated, out of date, or mix up three different things: no building permit, no building code, and no building department.

This guide separates fact from video hype. Every county named below as permit-free was checked against that county's own official website or an official state source on 25 November 2026. Counties we could not verify are listed at the end as NOT VERIFIED, not presented as fact. If a county is not on the verified list, that does not prove it requires a permit. It means we could not confirm it from an official source, and you should check it yourself before buying land or breaking ground.

## First: Three Different Meanings of "No Permit"

People use "no permit county" to mean three different things, and the difference matters more than the label.

**No building permit.** The county does not issue a building permit for a home, does not review your plans, and does not inspect the construction. This is the strongest version of the claim, and it is the one this article tests.

**No building code.** The county has not adopted a building code, so there is no local code to enforce. But the county may still issue a permit, check zoning and floodplain status, and require other approvals. A county with no code is not automatically a county with no permits.

**No building department.** The county has no office called a building department. Permits and rules may still exist, handled by a planning office, an environmental health department, or a fire marshal instead.

Keep those three apart and most of the confusion disappears. A county can have no building department and still require a septic permit, a floodplain permit, and a driveway permit. That is the normal pattern in the counties below.

![Rural unincorporated county land with a newly built home and no nearby city building department](/blog/counties-build-without-permit-1.webp)

## Why Texas Has So Many of These Counties

Most of the verified examples in this article are in Texas, and that is not a coincidence. It comes from how Texas law works.

Texas counties have no general power to create or enforce building codes in unincorporated areas. The only building-code authority a Texas county has comes from one narrow law: Subchapter F of Chapter 233 of the Texas Local Government Code. That law applies only to a county whose commissioners court has adopted an order requiring it, and even then it covers only new residential construction of single-family houses and duplexes. Crucially, the law says it may not be construed to require prior approval by the county before construction begins, and the county may not charge a fee to enforce the standards. Instead, the builder arranges private inspections.

So in a Texas county that has never adopted a Subchapter F order, there is simply no county building permit to apply for. The county says so itself on its own website. That is why Texas dominates every list of permit-free counties, and why the same logic does not transfer to states with statewide codes.

Note the limit: this is about unincorporated areas, land outside any city limit. Inside a city in the same county, the city's building department and building code apply in full. A county being permit-free never means the towns inside it are.

## Verified: Burleson County, Texas

Burleson County's own official website states the position plainly on its permits page for construction in unincorporated areas: "Unlike cities in Texas, the county has no authority to create or enforce building codes in unincorporated areas, nor to require building inspections."

That is a verified no-building-permit county. But read the rest of the same page before you celebrate, because several permits still apply:

- **Septic permits are required on all septic systems.** The county requires permits for new, modified, or repaired on-site sewage facilities (OSSF), handled through its environmental office.
- **Floodplain permits are required for development in the floodplain.** Burleson County participates in FEMA's National Flood Insurance Program, and approval is required before construction begins in a mapped floodplain. Outside the floodplain, no floodplain permit is needed.
- **A permit is needed for utility construction in the county right-of-way**, and a separate access permit is needed for a driveway and culvert on county right-of-way.
- **Subdivision regulations apply** if you are dividing land.

Burleson County is the cleanest example of the pattern: no building permit, no inspections, and still a real list of other approvals.

## Verified: Parker County, Texas

Parker County, west of Fort Worth, says it even more directly on its official Permitting page: "Please note: Parker County does not issue building permits or certificates of occupancy." The same page adds that there are no zoning requirements in unincorporated areas of Parker County.

What the county does regulate, through its Permitting Department, is a short list:

1. On-site sewage facilities in the unincorporated area
2. Development in special flood hazard areas
3. Complaint investigations for Health and Safety Code violations
4. The stormwater program

There is one more wrinkle worth knowing. Before construction of any commercial or multifamily project, the county says to contact the Parker County Fire Marshal's Office for fire and life safety review, and a Certificate of Compliance may be issued when an inspection shows full compliance. That applies to commercial and multifamily work, not to a single-family home, but it shows the county is not absent from construction entirely.

The county also encourages property owners to submit plans for review before construction, especially those who need a Certificate of Compliance for loan funding, insurance, or regulatory licensing. That is a hint about the resale and financing risks discussed below: the county will not force a review, but your lender or insurer may want one anyway.

## Verified: Loving County, Texas

Loving County, in far West Texas, is the county most often named first in videos about building without permits. The verification here comes from an official county document: the Loving County Appraisal District's 2020 Annual Report, which states, "Building permits are not issued in Loving County." The appraisal district is a political subdivision of the State of Texas, and its report explains that new construction is identified by field appraisers driving the county rather than through a permit system.

Two honest caveats. First, the source is the appraisal district's 2020 report, not a current statement on a county government website; Loving County has almost no web presence of its own, and we could not find a newer official statement. Second, "no building permits issued" does not mean no other rules apply. Texas state law on septic systems, wells, and electrical work still applies, and any land inside an incorporated area would follow that town's rules. Treat Loving County as verified for the narrow claim that the county issues no building permits, and still check septic, floodplain, and utility requirements for your specific parcel.

![Septic system installation on rural land that still requires a permit even where no building permit exists](/blog/counties-build-without-permit-2.webp)

## Not Actually Permit-Free: Greenlee County, Arizona

Greenlee County is the cautionary example, and it is why verification matters. It appears on nearly every "no building code" list, and it is often described as the one county in Arizona without residential building codes. That part may be true. But Greenlee County is not a county where you build without a permit.

Its own official Planning and Zoning page states: "The Planning Office issues Zoning Use Permits, Building Permits for site built homes, and Floodplain Permits." Manufactured home permits and septic system permits are issued by the Health Department. The county describes itself as the regulatory authority for all land use and development on private property in the unincorporated county.

So Greenlee County may have no adopted building code, but it still issues a building permit for a site-built home, still requires a zoning use permit, and still requires floodplain and septic permits. Anyone who buys land there expecting zero paperwork will be surprised at the planning counter. "No building code" and "no building permit" are different claims, and Greenlee County proves it.

## What Still Applies Almost Everywhere

Even in a verified no-permit county, a long list of rules can still reach your build. These are the ones that catch people most often.

### Septic systems

If your land is not on a public sewer, the septic system almost always needs a permit and an inspection. In Texas, Chapter 366 of the Texas Health and Safety Code regulates on-site sewage disposal systems, and permits are issued by the state environmental agency's local authorized agent, usually the county. Burleson and Parker Counties both list septic permitting as one of their core functions. A county with no building permit still inspects your septic system before it is covered up and put into service.

### Floodplains

If any part of your parcel is in a FEMA-mapped floodplain, expect a floodplain development permit and an elevation certificate. Counties that participate in the National Flood Insurance Program must regulate development in the floodplain, and that requirement does not disappear when the building permit does. Check the FEMA flood map for your exact parcel before you buy.

### Electrical, plumbing, and wells

State law keeps working where the county stops. In Texas, electrical and plumbing work can still fall under state licensing and code requirements, and water wells are permitted through groundwater districts or the state. In other states, the state fire marshal, health department, or environmental agency may be the authority that inspects your work even though the county does not.

### Zoning, subdivisions, and deed restrictions

Some no-permit counties also have no zoning in unincorporated areas. Parker County says so directly. Others have zoning, minimum lot sizes, setbacks, and subdivision rules even though they issue no building permit. And none of this touches private restrictions: deed restrictions, HOA covenants, and utility easements are private legal limits on your land, and a county's silence does not override them.

### Driveways and road access

Connecting a driveway to a county road usually needs an access or culvert permit from the road department. Burleson County requires one. This is easy to forget and expensive to fix if the culvert is the wrong size or in the wrong place.

## The Risks of Building With No Permit, Even Where None Is Required

Building legally without a county permit is not the same as building safely, and the risks show up later, usually when money is involved.

**Resale.** A future buyer, their lender, and their appraiser will want evidence the house was built to a recognized standard. With no permit record, no inspections, and no certificate of occupancy, that evidence has to come from somewhere else: private inspection reports, engineer letters, photos of each construction stage, and receipts for materials. Keep all of it from day one. A house with no paper trail sells slower and for less, if it sells at all.

**Insurance.** An insurer can decline to cover a home, or deny a claim, if the construction does not meet a recognized standard or if required approvals like the septic permit and floodplain permit were skipped. Get an insurance quote before you build, not after, and ask in writing what documentation the insurer wants.

**Safety.** No inspector means no second pair of eyes on the foundation, framing, wiring, and roof. The most common failures in uninspected builds are the invisible ones: undersized beams, missing hold-downs, bad wiring, and poor drainage. Hiring a private inspector at foundation, framing, and final stages costs a fraction of fixing those problems later, and it creates the paper trail your lender and insurer will want.

**Rules change.** A county with no code today can adopt one tomorrow, and a new state law can add requirements overnight. Texas counties can opt into Subchapter F by a commissioners court order. Check the current rules in writing, close to the date you plan to build, not from a video published months ago.

**Fines still exist.** "No building permit" does not mean "no fines." Skipping a required septic permit, building in a floodplain without approval, or installing a driveway without an access permit can each bring penalties, stop-work orders, or an order to remove the work. The fines come from the agencies that do have jurisdiction, not from the building department that does not exist.

![Homeowner calling a county planning office to check permit requirements before building](/blog/counties-build-without-permit-3.webp)

## How to Check Your Own County in an Afternoon

Do not trust a list, including this one. County rules change, and the only answer that counts is the one for your parcel, in writing, from the authority that has jurisdiction over it. Here is the check, in order:

1. **Find out whether the parcel is inside a city limit.** If it is, the city building department is your authority and the county's rules are mostly irrelevant. The county appraisal district map or the county's addressing office can confirm this.
2. **Call the county planning, permitting, or environmental health office** and ask four questions: Do you issue building permits for a single-family home here? Have you adopted a building code? What permits do I need for septic, floodplain, driveway, and well? Is there zoning or a minimum lot size? Get the answers in writing, by email if possible.
3. **Check the FEMA flood map** for the parcel, and ask the county floodplain administrator whether a floodplain permit is required.
4. **Ask your lender and insurer** what documentation they require for a home with no permit record, before you commit to the land.
5. **Budget for private inspections** at foundation, framing, and completion, and keep every report, photo, and receipt. If you ever sell, that file is your permit history.

If you are comparing timelines and costs across counties, our [permit timeline calculator](/tools/permit-timeline-calculator) and [permit fee calculator](/tools/permit-fee-calculator) can help you plan the approvals you do need. And if your build includes a shed or outbuilding, check the rules first with our [shed permit checker](/tools/shed-permit-checker). For any county, you can also look up the local authority in our [AHJ directory](/ahj).

## Frequently Asked Questions

### Is there any county in the US with truly zero building rules?

No. That is the most important takeaway of this article. Even in counties that issue no building permit, septic permits, floodplain rules, state electrical and plumbing law, well permits, driveway permits, and private deed restrictions can all still apply. "No building permit" is a narrow claim about one county office, not a promise of zero regulation.

### Does "no building code" mean I can build anything?

No. It means the county has not adopted a local building code and does not inspect construction against one. State laws, floodplain rules, septic rules, zoning, and deed restrictions still apply. It also means nobody is checking your work, so the safety responsibility is entirely yours. Building to the International Residential Code voluntarily is the sensible default even where no one requires it.

### Why do so many permit-free counties seem to be in Texas?

Because Texas law gives counties almost no building-code authority in unincorporated areas. A Texas county can only apply residential code standards if its commissioners court opts into Subchapter F of Chapter 233 of the Local Government Code, and even then the law forbids requiring prior county approval or charging a fee. In states with a statewide building code, counties do not have this gap.

### Can a county that is permit-free today start requiring permits later?

Yes. A county commissioners court can adopt new orders, and state legislatures can change the law. Missouri, for example, has no statewide building code and leaves adoption to local jurisdictions, so the answer there varies county by county and can change. Always verify the current rules close to your build date.

### I bought land in a county on a video list. What should I do first?

Do not start building on the video's word. Call the county planning or permitting office, confirm whether a building permit is required for your parcel, and ask about septic, floodplain, driveway, and zoning in the same call. Then check the FEMA flood map and talk to your lender and insurer. That one afternoon of checking is cheaper than any surprise later.

### What if my county is on the NOT VERIFIED list below?

It means we could not confirm its status from an official county or state source in this research pass. It may or may not be permit-free. Treat it as unconfirmed and run the five-step check above, starting with a direct call to the county office.

## Sources

All sources accessed 25 November 2026. Only official county, state, or federal sources are used for factual claims about a county's permit status.

1. Burleson County, Texas, official website, "Permits for Construction in Unincorporated Areas" — states the county has no authority to create or enforce building codes in unincorporated areas or require building inspections; septic permits required on all systems; floodplain permits required in the floodplain; driveway and utility permits required. https://www.burlesoncountytx.gov/page/living.permits
2. Parker County, Texas, official website, Permitting Department — "Parker County does not issue building permits or certificates of occupancy"; no zoning in unincorporated areas; department regulates on-site sewage facilities, floodplain development, Health and Safety Code complaints, and stormwater; commercial and multifamily fire review through the Fire Marshal. https://www.parkercountytx.gov/130/Permitting
3. Loving County Appraisal District, 2020 Annual Report — "Building permits are not issued in Loving County"; new construction identified by field appraisers. The appraisal district is a political subdivision of the State of Texas. https://www.lovingcad.org/Forms/GetDocument?subPath=Data Records&fileName=1672856451_Loving+CAD+Annual+Report+2020.pdf
4. Greenlee County, Arizona, official website, Planning and Zoning — "The Planning Office issues Zoning Use Permits, Building Permits for site built homes, and Floodplain Permits"; manufactured home and septic permits issued by the Health Department. https://greenlee.az.gov/ova_dep/planning-and-zoning/
5. Texas Local Government Code, Chapter 233, Subchapter F, Sections 233.151–233.153 — county residential building code standards apply only where the commissioners court has adopted an order requiring them; the subchapter may not be construed to require prior county approval before construction, and a county may not charge a fee to enforce the standards. https://statutes.capitol.texas.gov/Docs/LG/htm/LG.233.htm
6. Texas Health and Safety Code, Chapter 366, On-Site Sewage Disposal Systems — on-site sewage systems must comply with the chapter and applicable rules; the state commission or its authorized agent may impose a permit fee for construction, installation, alteration, repair, or extension of systems. https://www.co.orange.tx.us/media/Environmental Health Code Compliance/HS.366.pdf
7. Missouri Department of Public Safety, Division of Fire Safety, Frequently Asked Questions — "Because fire and building codes are adopted at the local level in Missouri, there is no state requirement for facilities to have an annual inspection unless such occupancy is regulated" by a state agency; "Missouri does not have a statewide fire code." https://dfs.dps.mo.gov/about/faqs.php
8. Off Grid Reality, "These U.S. Counties Let You Build Without Permission So Easily It Feels Illegal" (YouTube, May 2026) — cited only as the video whose county list prompted this article. Its county list was treated as a video claim, not a fact, and no county in this article is presented as permit-free on the video's authority. No county from the video's list is repeated here as verified unless it was independently confirmed from an official source above.

## NOT VERIFIED — Counties We Could Not Confirm From Official Sources

The following counties appear in videos or online lists about building without permits, but we could not verify their permit status from the county's own official website or a state source in this research pass. They are NOT presented as permit-free. Do not rely on them without checking directly with the county.

- **Brewster County, Texas** — no official county statement on building permits found.
- **Hudspeth County, Texas** — no official county statement on building permits found.
- **Delta County, Colorado** — no official county statement on building permits found.
- **Montezuma County, Colorado** — no official county statement on building permits found.
- **Douglas County, Missouri** — no official county statement on building permits found.
- **Shannon County, Missouri** — no official county statement on building permits found.
- **Fentress County, Tennessee** — no official county statement on building permits found.
- **Park County, Wyoming** — no official county statement on building permits found.
- **Cochise County, Arizona** — no official county statement confirming permit-free status found; the county publishes residential permit information, so do not assume it is permit-free.
- **Idaho County, Idaho** — no official county statement on building permits found.
- **Matanuska-Susitna Borough, Alaska** — no official borough statement confirming permit-free status found.
- **Terrell County, Texas (including the Marfa and Terlingua area)** — no official county statement on building permits found.
- **Greenlee County, Arizona, as a "permit-free" county** — NOT VERIFIED as permit-free, and the county's own official page contradicts the label: it issues building permits for site-built homes. Its no-adopted-building-code status, reported from a 2012 county engineering letter linked from the county planning page, was not directly verified from the county's own published document in this pass.

---

*Three counties verified, one famous name corrected, and a dozen more left honestly unconfirmed. That is the real picture: permit-free counties exist, they are mostly in Texas, and even there the septic permit, the floodplain permit, and the driveway permit are still waiting. Check your parcel, get it in writing, and [never let a deadline slip](https://permitwarden.com/signup).*$$, TRUE, NOW(), 'Counties Build Without Permit: Where It Is Possible and What Still Applies (2026)', 'Some counties build without permit rules for homes in unincorporated areas. Learn which counties are verified permit-free, what still needs approval, and the risks before you build.', 'Permit Warden', 'Guides', ARRAY['permit-free counties', 'building permits', 'rural building', 'permits'], '/blog/counties-build-without-permit-1.webp'),
('ai-reading-construction-drawings', 'AI Read Construction Drawings: What ChatGPT and Claude Can (and Cannot) Do With a Plan Set (2026)', 'Uploading a whole plan set to a chatbot and trusting the answers is how bids go wrong. Here is what AI can actually do with construction drawings, the preprocessing trick that makes it far more useful, and the human checks that keep you safe.', $$# AI Read Construction Drawings: What ChatGPT and Claude Can (and Cannot) Do With a Plan Set (2026)

Can AI read construction drawings? Yes, up to a point, and that point matters more than the yes. A chatbot can read the text on a plan sheet, pull out a door schedule, summarise the general notes, and turn a messy 40-sheet PDF into a searchable list. What it cannot do reliably is measure off a drawing, count every fixture, or tell you the stamped set says something it does not.

That gap is where contractors get hurt: an AI answer looks confident even when it is wrong, and a dimension it invents sounds exactly like a dimension it read. So the right question is not whether AI can read your drawings, but how to use it as a fast draft reader while a human stays in charge of every number in a bid, an order, or a permit application.

## Why a Raw Plan Set Breaks a Chatbot

A merged drawing set is big, dense, and full of cross-references. Sheets point to other sheets, and a single symbol can change meaning between trades. ContractorOS writer Tim Fairley, testing on a live 25-sheet warehouse set, found the set failed to upload to both Claude chat and a Claude Project. Even when a set loads, pushing every sheet into the model's context at once makes answers slower, vaguer, and sometimes wrong. He calls that accuracy loss "context rot".

His conclusion is blunt: AI can read construction drawings reliably only after the set has been converted to text. Most PDF drawings carry a vector text layer, the embedded text with its positions, and that layer can be extracted programmatically at near-perfect accuracy. Convert each sheet into structured text first, and the AI answers questions quickly and accurately because it queries text rather than interpreting images.

![Contractor reviewing a PDF construction drawing set on a laptop with AI summary notes beside the plans](/blog/ai-reading-construction-drawings-1.webp)

## ChatGPT and Claude on a Single Sheet

OpenAI's own help pages confirm the basic capability: ChatGPT lets you upload files, including PDFs, into a conversation, and you can ask it to summarise a document, extract information into a table, or answer questions about it. That works best one sheet at a time. Claude also accepts PDF uploads in chat, with visual analysis for PDFs of 100 pages or fewer and text-only reading for longer PDFs up to 1,000 pages, per Anthropic's help pages as summarised in November 2026. Those limits can change.

Ask for what is printed and nothing else. Try: "For sheets A-101 to A-104, list every room name and printed floor area, and every printed dimension string quoted exactly with the sheet number. Do not infer anything. If a value is not printed, write NOT PRINTED." Tell the AI to say so instead of guessing when part of a sheet is blurry, and ask for the sheet number with every fact.

The AI Contractor's video "How to Read Construction Drawings with ChatGPT (In Minutes)" covers this same single-sheet workflow. Its September 2026 date, exact title, and contents are supplied, not verified: we could not verify them from an opened source.

## The Drawing-Set-to-Database Method

The most practical method published in 2026 is the drawing-set-to-database approach shown by Josh Turner of ContractorOS in "How to Get Claude to Actually Read Construction Drawings (Drawing Set to Database)." The ContractorOS videos page lists that video under Turner's name, and its companion guide walks through the same method on a live warehouse set. We could not verify the video's August 2026 date from an opened source, so the date is supplied, not verified.

Both routes turn the set into searchable text once, then ask questions of the text. Route one builds a searchable database: a desktop agent splits the merged PDF into sheets, extracts the vector data, and writes it to Airtable, and Claude then pulls only the sheet data a question needs, using Google Antigravity. Route two is quicker: upload the set to NotebookLM, Google's research tool, then have Claude Code write a drawing.md text file for every sheet, so later tasks read small text files instead of the PDFs. NotebookLM's answers carry citations back to the source passage.

The headline claim is that a drawing.md file uses around 30 times less context than the equivalent PDF drawing, but that figure comes from ContractorOS's own testing, not an independent benchmark. The same caution applies to Tim Fairley's video "How to Get AI to Read Construction Drawings (50x Less Tokens, 20% More Accurate)": the "50x less tokens, 20% more accurate" figures are the video's own claim, not a verified fact, and we could not verify that video's July 2026 date or its 148,014 view count from an opened source either.

## A Safe Workflow: AI Draft, Human Check

Here is a routine a small contractor can run on a real job without buying specialist software:

1. **Start with the stamped set only.** Check the revision letters before you upload anything.
2. **Split the set by trade or section.** Do not feed a 200-sheet package to a chat at once.
3. **Extract first, ask second.** Build your index as one text summary per sheet plus the schedules as tables.
4. **Ask for printed facts with sheet numbers.** "A-102, Kitchen/diner, printed area 28.4 m2" is checkable. "About 28 square metres" is not.
5. **Verify every number that matters.** Check dimensions, quantities, levels, and sizes against the stamped sheet before they go into a bid, an order, or a permit application. Spot-check at least three rows of every schedule by hand.
6. **Re-run the index on every revision, and keep the AI's output as a draft.** A stale index is worse than no index, because the AI will answer confidently from superseded drawings. Nothing it produces goes straight to a client, a supplier, or an AHJ without a named person signing off on it.

![Door and finish schedules extracted from construction drawings into a structured table](/blog/ai-reading-construction-drawings-2.webp)

## The Risks, Stated Plainly

A model can return a confident-looking dimension that appears nowhere on the drawing. Small digits and rotated text are misread most often, so always add a dimension string up and compare it with the overall dimension. If the AI indexed revision C and the AHJ stamped revision D, every answer is out of date. Scanned or image-only PDFs have no vector text layer, so the honest answer for an unreadable area is "cannot read," not a guess.

Drawing sets contain client names and project details, so check the AI service's data terms before uploading. Do not upload a set you do not have the right to share.

Permit Warden does not endorse ChatGPT, Claude, NotebookLM, Airtable, or any other AI tool named here. They are described because contractors already use them, not because we recommend one over another. No prices are stated, because prices and plan limits change often.

## What This Has to Do With Permits

AI reading your drawings does not change what the AHJ needs: stamped set, right forms, right fees, right inspections in order. What a good drawing index does is make the permit work faster: you find the sheet the plans examiner asks about in seconds, and you catch the plan-schedule mismatch before the AHJ does.

Permit Warden already has a small piece of this puzzle in a different form: browser-side PDF OCR that pre-fills permit and license forms, with the recognition running in your browser so the image is never uploaded. That is a form-filling aid, not an AI drawing reader: it does not measure, count, or interpret plan sheets. For the permit side, use the [permit timeline calculator](/tools/permit-timeline-calculator), the [permit fee calculator](/tools/permit-fee-calculator), and the [AHJ directory](/ahj). [Permit Warden](https://permitwarden.com/signup) tracks every permit and deadline in one dashboard with reminders before anything expires.

![Engineer checking AI-extracted dimensions against the stamped paper drawing set](/blog/ai-reading-construction-drawings-3.webp)

## Practical Checklist: Before You Trust an AI Read of Your Drawings

- [ ] You are working from the current stamped revision.
- [ ] The set was split by trade or section, not uploaded as one giant file.
- [ ] Schedules were extracted as tables, and you spot-checked at least three rows of each one by hand.
- [ ] Every AI answer you rely on carries a sheet number you can open.
- [ ] Every dimension in a bid or order was checked against the printed dimension string on the sheet.
- [ ] A named person reviewed the AI draft before it went to a client, supplier, or AHJ.

## Frequently Asked Questions

### Can ChatGPT read construction drawings?

Yes, for single sheets and clean digital PDFs. Upload the PDF through "Add photos or files," ask for a plain-language explanation or a table of printed facts, and check every number against the sheet.

### Can Claude read a whole drawing set?

Claude can read PDFs in chat, with visual analysis for PDFs of 100 pages or fewer and text-only reading for longer PDFs up to 1,000 pages, per Anthropic's help pages as summarised in November 2026. For a whole set, preprocessing works best: convert the set into a database or one text file per sheet first.

### Is AI accurate enough for quantity takeoffs?

No, not as a finished takeoff. Published testing from ContractorOS is clear: AI sets up the count, estimates it for an early budget, or checks a finished count, but it does not do the counting. Keep measuring and final counting with a human.

---

*AI can make a plan set searchable in an afternoon. It cannot take responsibility for a dimension. Use it for the reading, do the checking yourself, and [never let a permit deadline slip](https://permitwarden.com/signup).*
## Sources

All sources accessed 25 November 2026.

1. OpenAI, "Working with files in ChatGPT" (OpenAI Academy) — ChatGPT accepts PDF uploads via "Add photos or files" and can summarise PDFs, extract information into tables, and answer questions about them. https://openai.com/academy/working-with-files/
2. ContractorOS (Josh Turner), "AI for Reading Construction Drawings: A How-To" — raw plan sets fail in chat uploads; convert the set to text first (Airtable database via Google Antigravity, or NotebookLM plus one drawing.md file per sheet); AI reads, extracts and indexes but does not measure or understand spatial relationships; drawing.md uses around 30 times less context than the equivalent PDF in the author's testing. https://www.contractoros.build/blog/ai-reading-drawings/
3. ContractorOS videos page — lists "How to Get Claude to Actually Read Construction Drawings (Drawing Set to Database)" under Josh Turner AI, and "How to Get AI to Read Construction Drawings (50x Less Tokens, 20% More Accurate)" under Tim Fairley. https://www.contractoros.build/videos/
4. ContractorOS (Tim Fairley), "Can AI Do a Construction Takeoff? An Honest Test" — AI cannot reliably measure or count quantities off drawings; it sets up, estimates, or checks the count; outsourcing a finished takeoff to a human is usually cheaper and more accurate. https://www.contractoros.build/blog/can-ai-do-a-takeoff/
5. Anthropic help pages on Claude file uploads, as summarised 11 November 2026 — chat uploads up to 20 files, PDFs up to 1,000 pages, visual analysis for PDFs of 100 pages or fewer and text-only reading beyond that; project files capped at 30 MB each. Limits can change; check Anthropic's live help pages. Summary: https://www.datastudios.org/post/claude-file-upload-limits-and-supported-formats-in-2025
6. NotebookLM guides — NotebookLM is Google's research tool that answers only from the sources you upload (PDFs, Docs, links, YouTube videos) and cites the passage each answer comes from. https://techtippr.com/how-to-use-notebooklm/ and https://ai-trend-catchup.com/chat/21-notebooklm/
7. Correlation One, "How to Catch AI Hallucinations Before They Reach a Customer" — hallucinations are confident, convincing, and ungrounded; verification techniques include reverse prompting, contradiction checks, and claim-by-claim structured audits. https://www.correlation-one.com/blog/how-to-catch-ai-hallucinations-before-they-reach-a-customer
8. DGo Digital, "AI hallucination verification pipelines" — treat model output as a draft, ground answers in your own sources, require citations, check each claim, and route high-stakes answers to a person; hallucinations can be reduced, not removed. https://dgodigital.com/blog/ai-hallucination-verification-pipelines
9. Sagnik Bhattacharya, "Can AI Tools Read Construction Drawings? What to Check Afterwards" — AI reads text reliably, symbols sometimes, and geometry only as a guess; check printed dimensions against the scale bar and schedules row by row. https://sagnikbhattacharya.com/blog/construction-drawings-ai-tools-plans-markups
10. Permit Warden project files (internal, checked 25 November 2026) — browser-side PDF OCR pre-fills permit and license forms; recognition runs in the browser and the image is never uploaded. `app/(public)/features/page.tsx` and `lib/features/registry.ts` (feature id "pdf-ocr").

### What we could not verify (NOT VERIFIED)

- The AI Contractor video "How to Read Construction Drawings with ChatGPT (In Minutes)" — exact title, September 2026 date, and contents could not be verified from an opened source. NOT VERIFIED.
- Tim Fairley video "How to Get AI to Read Construction Drawings (50x Less Tokens, 20% More Accurate)" — July 2026 date and 148,014 view count could not be verified from an opened source. The "50x less tokens, 20% more accurate" figures are the video's own claim, not a verified fact. NOT VERIFIED.
- Josh Turner video "How to Get Claude to Actually Read Construction Drawings (Drawing Set to Database)" — August 2026 date could not be verified from an opened source. Title and author are confirmed via the ContractorOS videos page. NOT VERIFIED (date only).
- GPT-6.1 Terra and other 2026 model names and capabilities mentioned in third-party pages during research — not verified against OpenAI's official pages, so no claims about them are made in this article. NOT VERIFIED.
- Prices for ChatGPT, Claude, NotebookLM, Airtable, Antigravity, or specialist takeoff tools — not verified, so no prices are stated in this article. NOT VERIFIED.
- Any accuracy rate for AI drawing reading beyond the ContractorOS authors' own testing — no independent benchmark was found, so no general accuracy rate is claimed. NOT VERIFIED.$$, TRUE, NOW(), 'AI Read Construction Drawings: A Contractor''s Safe Workflow (2026)', 'Can AI read construction drawings? Learn what ChatGPT and Claude do well with PDF plan sets, where they invent dimensions, and a safe AI-draft-plus-human-check workflow.', 'Permit Warden', 'Guides', ARRAY['AI', 'construction drawings', 'plan review', 'contractors'], '/blog/ai-reading-construction-drawings-1.webp')
ON CONFLICT (slug) DO NOTHING;

SELECT count(*) AS published_posts FROM blog_posts WHERE published = TRUE;
SELECT slug FROM blog_posts WHERE published = TRUE ORDER BY published_at DESC LIMIT 8;
