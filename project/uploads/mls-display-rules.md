---
description: "Every per-MLS flag that changes what home search renders, what the UI does with it, and which code reads it"
---

# MLS display rules and flags

Each MLS licenses its data with its own conditions: whether the listing agent's name
may appear on a card, whether square footage may be exact, whose copyright text sits
under the listing. HomeASAP stores those conditions as columns on
`nplay.dbo.MLS_MultipleListingServices`, serves them from `GET /api/mls/{id}`
(`web/Common/NPlay.Common.Models.Services/MLS/MlsModel.cs`), and the front end reads
them at render time.

`On` counts production MLSs with the flag set, out of **192 active, non-deprecated**,
read 2026-08-20. Code sites are `searchspa/app/...` unless noted. Investigation
record: `worklog/2026-08-20/mls-display-rules-inventory.md`.

Three things to know before changing any of this:

- The payload booleans are **tri-state**: `true`, `false`, and `null` all occur.
  `searchspa` reads them with JS truthiness, so `null` behaves as off everywhere except
  `description.jsx:57`, which compares `=== false`.
- Flags reach a render site by two different paths in `searchspa`. Cards and the detail
  views prop-drill an `mlsData` object defaulted to `{}`, so every flag reads falsy
  while the MLS request is in flight. Sort labels, the card back and the landing page
  instead subscribe to the site agent's MLS cursor. For a listing outside the agent's
  MLS the two paths disagree.
- `search-next` normalises all of it in `apps/web/src/lib/mls-rules/`, decided in
  `search-next/docs/architecture/adr-007-mls-display-rules.md`. Read that before
  touching either front end.

## Display flags

| Flag | On | Surface | How the UI uses it | Code site |
|------|----|---------|--------------------|-----------|
| `ListingAgentOnOff` | 74 | Card | Courtesy line becomes `{label} {agent name}, {office name}`. Off, or either name missing, drops to `{label} {office name}`, then to a "not available" string. | `panels/card/index.jsx:329` |
| `LabelForIdxListingBroker` | 188 | Card, detail | Replaces the courtesy label. Two different hardcoded defaults for the same idea: `Courtesy of` on the card, `Listing courtesy of` on the detail. `ontrreb` returns an empty string, so it falls back. | `card/index.jsx:324`, `details/description.jsx:36` |
| `ShowLogoOnPropertyCard` | 46 | Card | Renders the MLS logo on the card. Needs three things together: the flag, a non-empty `LogoUrl`, and the resolved MLS id actually being in `listing.MlsIds`. That last check exists because the MLS resolver can hand back an unrelated MLS. | `card/index.jsx:373` |
| `LogoUrlForCards` | 65 | Card | A separate, usually smaller logo used on cards. Falls back to `LogoUrl`. `wanwmls` has a cards logo and an empty `LogoUrl`, so it renders nothing. | `card/index.jsx` |
| `ShowLargeBrokerOnPropertyCard` | 23 | Card | Brokerage name renders at the larger font size. | `card/index.jsx` |
| `ShowOnlyRangeLivingSquare` | 4 | Card, snapshot, highlights, contact | Living area renders as a range, never an exact figure. Threaded through `formatSquareFeet` at every site that prints square footage, including the map-pin popup. | `card/index.jsx:337`, `snapshot/index.jsx:44`, `property-highlights.jsx:133`, `lib/leaflet/index.js:1038` |
| `ShowOnlyRangeLotSize` | 3 | Spider view only | Same idea for lot size, but only the server-rendered crawler view reads it. `searchspa` never does, so the SPA shows exact lot size for those 3 MLSs. | `web/NPlay.HomeSearch.Wrapper/.../Views/Spider/ListingDetails.cshtml` |
| `DisplayLandTenure` | 2 | Card, snapshot | Adds the fee-simple / leasehold line. `himaui`, `mowcar`. | `card/index.jsx:346`, `snapshot/index.jsx:52` |
| `ShowDaysOnMarket` | 166 | Pin, highlights, snapshot | Shows the days-on-market line. `wanwmls` relabels it `Cumulative Days On Market`, keyed on the listing's MLS ids rather than the resolved record. **The snapshot reads `mlsData.showDaysOnMarket`, lowercase `s`, so its line never renders in production.** Nine other files spell it correctly. | `property-highlights.jsx:185`, broken read at `snapshot/index.jsx:66` |
| `ShowLogoOnPin` | 40 | Map pin | MLS logo inside the pin popup. | `lib/leaflet/index.js` |
| `ShowBrokerOnPin` | 27 | Map pin | Brokerage name inside the pin popup. | `lib/leaflet/index.js` |
| `ShowAgentOnPin` | 9 | Map pin | Listing agent name inside the pin popup. | `lib/leaflet/index.js` |
| `DetailListingAgentOnOff` | 78 | Detail | Prefixes the attribution line with the listing agent's name. The one flag compared with `=== false`: when it is explicitly off and there is no office label, the whole attribution block is dropped, but a `null` MLS record is not treated as off. | `details/description.jsx:57,65,80`, `property-highlights.jsx:60,68,82` |
| `AgentContactInfoOnOff` | 28 | Detail | Appends the listing agent's phone to the attribution line. | `description.jsx:48`, `property-highlights.jsx:51` |
| `DetailContactInfoOnOff` | 191 | Detail | Appends the listing office's attribution contact. On for all but one MLS. | `description.jsx:53`, `property-highlights.jsx:56` |
| `RealEstateLicenseNumberOnOff` | 17 | Detail, header, agent profile, FB header | Appends the licence number wherever an agent name renders, as `#12345` on the detail and `(12345)` in the agent dropdown. Also enforced server-side when building the agent model. | `description.jsx:49`, `header/index.jsx:173,193`, `panels-mobile/agent-profile/index.jsx:176`, `web/.../Infrastructure/AgentUnitOfWork.cs:177` |
| `ListingAgentLicenseNumberOnOff` | 6 | none | Intended as the listing agent's licence number on the detail page. Editable in the admin form, no front end reads it. | admin form only |
| `ShowAgentInListingDetail` | 189 | Detail, neighborhood, last-refreshed | Gates the site agent's photo and contact block in the detail pane, the agent block on the neighborhood tabs, and the "data last refreshed" line. Also changes the detail column layout: with the disclosure not inline and this on, the CTA column becomes half width. | `description.jsx:131,142`, `neighborhood/for-full.jsx:108`, `last-refreshed/index.jsx:29` |
| `ShowOriginatingMls` | 12 | Detail | Prints the originating MLS name for a listing that arrived through a data share, when the listing carries one. | `description.jsx:91` |
| `ShowDisclosureUnderListingDetail` | 43 | Detail, footer | Moves the disclosure from the page footer to directly under the listing detail. The footer suppresses itself when this is on, and the detail's column widths change with it. | `description.jsx:112,131,144`, `listing/footer/index.jsx:83` |
| `ShowAgentOnSlider` | 171 | Photo slider | Agent bar over the photo slider. Legacy only renders it when `ShowBrokerOnSlider` is off, so the two are mutually exclusive. `cacrisnet` sets both. | `photo_slider/index.jsx:270` |
| `ShowBrokerOnSlider` | 23 | Photo slider | Broker bar over the photo slider, and it wins over the agent bar. | `photo_slider/index.jsx:270` |
| `ShowMortgageCalculatorInMLSSection` | 188 | Snapshot | Third gate on the mortgage calculator inside the MLS section (NPLAY-5157). When off, the snapshot renders its short version and hides the calculator. | `snapshot/index.jsx:29,83,111` |
| `ShowMortgageCalculatorDisclaimer` | 1 | none | Intended as an extra calculator disclaimer. Admin form only, no reader. `orwvmls-h`. | admin form only |
| `ShowHomeInspectionInMLSSection` | 188 | Snapshot | Third gate on the home-inspection block in the MLS section. | `snapshot/index.jsx:90` |
| `HideThumbnailsInPhotoGallery` | 1 | Gallery | Hides the thumbnail strip with `display: none`. `wanwmls`. Returns `null` rather than `false` on some MLSs, including `flragfl6`. | `photos/container.jsx:460` |
| `ShowLargeBrokerOnALP` | 7 | Agent landing page | Brokerage name renders large, and an extra broker block appears. Desktop and mobile landing both read it. | `landing/index.jsx:147,151`, `panels-mobile/landing/index.jsx:190` |
| `IsSearchLicenseAgreementShown` | 2 | Landing, onboarding, header | Buyer must accept a search licence agreement before searching. Shown on the landing page, in onboarding, and checked across the whole MLS array in the header search. `ksheart`, `mnrmls-y`. | `landing/index.jsx:294`, `onboarding/index.jsx:158`, `header/search.jsx:68` |
| `IDXLogoOnOff` | 178 | none | Master switch for showing the MLS logo. Admin form only; the per-surface logo flags are what the UI reads. | admin form only |
| `ListingBrokerOnOff` | 178 | none | Legacy sibling of the card and detail broker flags. Admin form only. | admin form only |
| `ParticipatingBrokerOnOff` | 178 | none | Legacy participating-broker attribution. Admin form only. | admin form only |
| `ParticipatingAgentOnOff` | 186 | none | Same, for the participating agent. Admin form only. | admin form only |
| `ParticipatingBrokerPhoneOnOff` | 2 | none | Same, for the phone. Admin form only. | admin form only |
| `DetailParticipatingBrokerOnOff` | 178 | none | Detail-page variant. Admin form only. | admin form only |
| `DetailParticipatingAgentOnOff` | 185 | none | Detail-page variant. Admin form only. | admin form only |
| `ShowSocialButtons` | 175 | none | No reader in any repo. | admin form only |
| `ShowDirections` | 188 | none | No reader in any repo. | admin form only |
| `EnableSearch` | 128 | none | Reads like a kill switch for search on that MLS. Nothing reads it, and search works regardless. | model and admin form only |
| `MaxSearchResultCount` | n/a | none | Reads like a per-MLS result cap. Nothing reads it. | model and admin form only |
| `DisablePreview` | 0 | Demo | Excludes the MLS from demo and preview promotions. Set on zero active MLSs; read by marketing-campaign preview code and the SPA's demo action, not by home search. | `actions/demo.js:225,306` |

## Rules that decide which listings exist at all

Server-side, in `NPlayApi` and the RealData sync. No display flag can override them.

| Rule | What it does | Code site |
|------|--------------|-----------|
| `ListOnInternet` | Per listing, not per MLS: the IDX opt-out the seller signed. Every search filter requires it true, and the detail endpoint returns 401 without it. | `ListingController.cs:677,793,1294`, `LocationsIndexer.cs:385` |
| `ProvidesListOnInternet` | When an MLS feed carries no opt-out field, every listing is treated as visible. | `MlsSynchronizationContext.cs:178`, `SourceREQueryConnector.cs:28` |
| `MlsDataRestrictions.IDXWebsiteOnly` | Data may appear on the IDX website only, so listing-change notifications (email, social posts) are suppressed. | `MlsSynchronizationContextProvider.cs:143,1018,1478`, `ListingChangeNotifier.cs:160` |
| `ShowFeaturedListingsForIDXOnly` | The MLS only permits Featured Listings for agents it approved. An agent with no `HomeSearchRegisteredDateTime` and no `AllowFeaturedListingsWhenHidden` setting gets none. 1 MLS: `wanwmls`. | `ListingController.cs:1599` |
| `RestrictListingsToMemberAgents` | The MLS's listings only appear on its own members' sites. Legacy injects a stylesheet hiding single-MLS listings unless `body[data-agentmlsid]` matches; search-next computes it per listing instead. 1 MLS: `cabareis`. | `mls-disclosure/index.jsx:66`, `isRestrictedFromAgent()` |
| Serviceable MLS set | An agent serves their own MLS, plus every MLS reached through a data share, plus self-affiliations. | `MatchedAgent.ServiceableMlsIds`, `nplay.dbo.MLS_DataShares` |

## Compliance text and map defaults

| Field | How the UI uses it |
|-------|--------------------|
| `IDXStatement` | Required IDX attribution, HTML, rendered in the footer or under the detail. 189 of 192 MLSs have distinct text. |
| `Copyright` | MLS copyright line, HTML. 191 of 192 distinct. Production `moselmo` is the only one containing a tag, a single link. |
| `Disclosure` | In the payload, empty on every MLS sampled, nothing reads it. |
| `Latestupdate` | Published as the "data last updated" line. |
| `DataProvider` | `MlsGrid` triggers the MLS GRID compliance paragraph. |
| `CentralLatitude`, `CentralLongitude`, `DefaultZoomLevel` | Default map view for demo and preview searches, and the sitemap generator's tiling. |
| `LogoUrl` | Logo used in disclaimers, and the gate for the card logo. |

Because 191 of 192 MLSs have distinct copyright text, the disclosure resolver follows
the **listing**, not the site agent: buyer search is geographic with no MLS filter, so
a single Tampa bounding box returns listings across 16 MLSs. `NPLAY-6388` then
suppresses the disclosure entirely when the listing is the site agent's own, matched on
MLS agent id or MLS office id, compared upper-cased.

## Per-MLS exceptions hardcoded in the front end

Not columns. MLS ids written into the code.

| MLS | Rule |
|-----|------|
| `ontrreb` | Prices render with `C$` (`lib/utils.js:798`). |
| `moselmo` | Forced MLS GRID compliance paragraph despite its `DataProvider` value, commented as a temporary band-aid. |
| `wanwmls` | Photos letterboxed instead of cropped, and days on market relabelled cumulative. The two rules read different inputs, the resolved MLS record and the listing's MLS ids. |
| `memreis-y` | Adds the `Leased Land:` line to the snapshot. |
| `casmls-r` | Landing-page broker layout variant. |
| `scccar` | Landing page uses an equal-size agent block. |
| `tx` prefix | Every Texas MLS id gets the TREC broker notice on the landing page. |

## Where the flags are edited

`web/NPlay.Services.Admin/.../Areas/MlsPage/Views/Mls/ManageMls.cshtml` is the staff
form; `MlsController.cs` around line 600 is the write path. MLS Ops sets these when a
licence is signed or renegotiated. Anything marked "admin form only" above is editable
there and has no effect.

## Consumers

- `searchspa`, the live IDX home search, reading `mlsData.<Flag>` inline at about 30
  render sites.
- `search-next`, through `parseMlsRules()` in `apps/web/src/lib/mls-rules/index.ts`.
- RatePlug and Afordal search, through `MlsRulesModel` in `RatePlugController.cs:359`
  and `:657`, which carries nine fields only: `Id`, `LabelForIdxListingBroker`,
  `ListingAgentOnOff`, `ShowOnlyRangeLivingSquare`, `DisplayLandTenure`,
  `ShowLogoOnPropertyCard`, `LogoUrl`, `LogoUrlForCards`,
  `ShowLargeBrokerOnPropertyCard`.
