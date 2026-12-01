repo: homeasap/leads-manager
branch: test

## Last sync

date: 2026-08-20T21:10:00Z

### Updated in this project

- Built `Pro Workspace.dc.html` — paired Agent / Loan Officer leads workspace on the repo's navy shell, segment sidebar, and lead-profile structure.
- Carried over heat scoring (LeadPriority), locked/custom segments, AI-summary gradient accent, notes & tasks, and the AI-tab treatment.
- Added the road-to-closing stage model, partner sharing / hand-off, and role-walled financial visibility (new, not in repo).
- Lead detail shipped in two takes: modal over the grid (matches repo) and full-page workspace.

## Screen map

| Project screen | Repo files it was built from |
|---|---|
| Pro Workspace — navy sidebar, segments, usage badge, profile | `components/navigation/Sidebar.tsx`, `SidebarNavItem.tsx`, `SegmentList.tsx` |
| Pro Workspace — leads grid, filter chips, columns, pagination | `components/grid/LeadsGrid.tsx`, `gridColumns.ts`, `FilterChips.tsx`, `controls/Pagination.tsx` |
| Pro Workspace — lead detail modal (take A) | `components/modals/LeadProfileModal.tsx`, `LeadProfile/LeadProfileSidebar.tsx` |
| Pro Workspace — Activity tab (viewed / searches / nurture) | `LeadProfile/LeadProfileActivityTab.tsx`, `activity/ViewedListingsGrid.tsx`, `SavedSearchesGrid.tsx`, `NurtureGrid.tsx` |
| Pro Workspace — AI summary blocks | `LeadProfile/AISummaryTab.tsx`, `controls/AISummaryButton.tsx` |
| Pro Workspace — heat / temperature | `lib/enums/LeadPriority.ts`, `controls/TemperateControl.tsx` |
| Pro Workspace — role routing (agent / loan-officer) | `lib/types/user.ts`, `middleware.ts` |
| Design language, tokens, anti-references | `PRODUCT.md`, `tailwind.config.js` |
