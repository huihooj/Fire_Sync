# FireSync

FireSync is a Microsoft Power Apps Canvas app concept for ELEC1005 Assignment 2. It supports a volunteer fire brigade with incident reporting, availability tracking, captain assignment, equipment blocking, and role-based access.

This repository contains the implementation handoff package that can be imported/recreated in Power Apps Studio, plus a runnable local prototype for quick UI and workflow review.

## Repository Contents

- `powerapp/BUILD_GUIDE.md` - exact Power Apps build steps, screen list, controls, and formulas.
- `powerapp/formulas/` - Power Fx formulas for app startup, navigation, validation, incident creation, assignment, and response updates.
- `powerapp/screens/screen-inventory.md` - screen-by-screen mapping from Figma to Power Apps controls.
- `sharepoint/schema.json` - SharePoint list schema for the five backend lists.
- `sharepoint/sample-data/` - starter CSV rows for demo and testing.
- `tests/TestStudioPlan.md` - Test Studio plan mapped to AC1-AC10.
- `docs/MonitorAccessibilityChecklist.md` - Monitor and accessibility evidence checklist.
- `prototype/` - local browser prototype matching the Power Apps workflows and Figma visual direction.

## Current Tooling Status

The local machine does not currently have the Power Platform CLI (`pac`) or GitHub CLI (`gh`) installed, so this implementation is delivered as source/design/formula files rather than a packed `.msapp`. Microsoft currently recommends source-controlling Canvas apps through Power Platform Git Integration or files under the extracted `.msapp` `Src` directory; older `pac canvas pack/unpack` commands are preview/deprecated.

Official references used:

- Microsoft Learn: View source code files for canvas apps: https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/power-apps-yaml
- Microsoft Learn: Power Platform CLI canvas command group: https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/canvas

## Fast Preview

Open `prototype/index.html` in a browser to review the app flow locally.

Demo credentials in the prototype:

- Volunteer: `andy@firesync.demo`
- Captain: `phil@firesync.demo`
- Captain ID: `12345678`

The prototype uses in-memory/local browser state. The production Power Apps build should use the SharePoint lists defined in `sharepoint/schema.json`.

## Power Apps Build Summary

1. Create the five SharePoint lists from `sharepoint/schema.json`.
2. Import the sample CSV rows into the corresponding lists.
3. Create a phone Canvas app in Power Apps Studio.
4. Add SharePoint data sources: `Users`, `Volunteers`, `Incidents`, `Assignments`, `Equipment`.
5. Build the screens listed in `powerapp/screens/screen-inventory.md`.
6. Apply formulas from `powerapp/formulas/`.
7. Run Test Studio cases in `tests/TestStudioPlan.md`.
8. Capture Monitor/accessibility evidence using `docs/MonitorAccessibilityChecklist.md`.

## Submission Notes

For GitHub submission, include this full repository plus either:

- the exported `.msapp` from Power Apps Studio, or
- the Git-integrated Canvas app source produced by Power Platform.

Keep screenshots and Monitor evidence with the final Confluence export so the implementation and documentation stay aligned.
