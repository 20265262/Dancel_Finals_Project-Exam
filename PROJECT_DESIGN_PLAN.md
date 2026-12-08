# READY PH — Project Design Plan (Draft / Final Review Copy)

# 1. Website theme and selected SDG
Selected SDG: United Nations Sustainable Development Goal 11 — Sustainable Cities and Communities.

Philippine issue addressed: Households need practical, understandable ways to prepare for locally relevant hazards such as typhoons, floods, earthquakes, landslides, volcanic activity, and vegetation fires. General preparedness information can be difficult to turn into a household-specific plan. READY PH organizes educational hazard guides, emergency-kit checklists, family communication worksheets, and links to official Philippine information sources.

# 2. Website objective
READY PH aims to help Filipino households:
1. Identify hazards using information confirmed by their barangay or local Disaster Risk Reduction and Management Office (DRRMO).
2. Prepare emergency supplies that reflect household size and individual needs.
3. Agree on communication methods, meeting places, and evacuation arrangements.
4. Understand general protective actions for selected hazards.
5. Include children, older adults, people with disabilities, and pets in preparedness planning.
6. Find credible official sources for current warnings and instructions.

The website is educational. It is not a live alert system, emergency dispatch service, location-based hazard calculator, or real-time evacuation-center directory.

# 3. Target audience / demographic
- Primary audience: Filipino households and individuals who want to begin or improve a household disaster-preparedness plan.
- Secondary audience: students, teachers, caregivers, and community members discussing disaster risk reduction.
- User needs: plain-language explanations, clear navigation, practical checklists, locally verifiable information, readable layouts, keyboard access, and inclusive planning guidance.
- Design considerations: mobile-first reading, short sections, descriptive headings, visible focus states, alt text, accessible labels, and responsive layouts.

# 4. Specific pages and content
1. Home (index.html): Project introduction, hazard guide shortcuts, go-bag and family-plan entry points.
2. Local Risk (local-risk.html): Questions for barangay / DRRMO, local hazard profile worksheet, official sources.
3. Earthquake (earthquake.html): Before, during, and after actions; Drop, Cover, and Hold On.
4. Flood (flood.html): Warning awareness, evacuation, floodwater and electrical safety, recovery.
5. Typhoon (typhoon.html): Wind, rain, flooding, storm surge, official warnings and evacuation.
6. Landslide (landslide.html): Local risk awareness, possible warning signs, evacuation, post-slide precautions.
7. Volcano (volcano.html): PHIVOLCS alert guidance, ashfall, lahars, danger-zone instructions.
8. Wildfire (wildfire.html): Vegetation-fire planning, smoke exposure, early evacuation, recovery.
9. Go-Bag (checklist.html): Native HTML checklist for food, water, health, communication, documents, and special needs.
10. Family Plan (family-plan.html): Meeting points, out-of-area contact, roles, backup communication.
11. Evacuation (evacuation.html): Route verification, evacuation center, accessible transport, check-in.
12. Contacts (emergency-contacts.html): Local contact worksheet and printable contact record.
13. Pets (pets.html): Animal supplies, carriers, veterinary records, evacuation planning.
14. Inclusive Plan (accessibility.html): Mobility, health, communication, autonomy, and accessibility needs.
15. Safety Guides (safety-guides.html): Five original short educational videos and readiness actions.
16. Resources (resources.html): PAGASA, PHIVOLCS, OCD, NDRRMC, Philippine Red Cross, and W3C.
17. References (references.html): APA-style source list and original-media attribution.
18. About (about.html): Project purpose, SDG alignment, objectives, design decisions, and limitations.

# 5. Layout / wireframe notes
Shared page structure: Skip-to-content link → branded header and primary navigation → main content → consistent footer.

Home page: Two-column hero (intro + original illustration) → hazard guide card grid → go-bag feature panel → family plan / local risk panels → safety notice.

Hazard guide pages: Breadcrumb-like eyebrow / page title → short introduction → original illustration → three-column Before / During / After content → hazard-specific practical notes → official source link where applicable.

Tool pages: Introductory explanation → grouped native HTML form fields or checkboxes → instructions and limitations. Forms are not submitted or stored.

Reference / resource pages: Introductory explanation → clearly labelled source cards or ordered reference list → media attribution and safety limitations.

# 6. Color scheme and explanation
- Forest green `#176B58`: primary actions, identity, and headings; associated with stability and readiness.
- Deep green `#104C40`: dark feature backgrounds and strong contrast.
- Warm cream `#F6F5EF` / `#FFFEFA`: calm page and card backgrounds.
- Terracotta `#D66A3A`: restrained accent for emphasis.
- Ink `#172D2B`: main text.
- Muted text `#526765`: supporting descriptions.

Color is not the only way to communicate meaning. Links are underlined, focus states are visible, and text remains available without images. Contrast should be checked with a contrast checker before submission.

# 7. Technologies and constraints
- HTML5 semantic elements and CSS3.
- One shared external stylesheet: `styles.css`.
- No Bootstrap or similar framework.
- Basic JavaScript is used only for small usability improvements: mobile navigation, go-bag checklist progress and browser-local saving, and print actions for worksheets. No frameworks or external JavaScript libraries are used.
- Native HTML checkboxes and form controls provide basic browser interactions; selections and worksheet entries are not stored.
- Responsive CSS Grid / Flexbox and media queries.

# 8. References
See `references.html` for the source list and links. Principal references include PAGASA rainfall and storm-surge guidance; PHIVOLCS volcano alert levels; OCD and NDRRMC official sites; Philippine Red Cross; and W3C WCAG 2.2.

# 9. Student completion fields
Student name: Dancel, Euri P.
Course / year / section: BSCS 1 - IAA1
Instructor: Lorie Narag
Date submitted: 12/2/26
