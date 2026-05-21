# FireSync

FireSync is a Microsoft Power Apps Canvas app concept for ELEC1005 Assignment 2. It supports a volunteer fire brigade with incident reporting, availability tracking, captain assignment, equipment blocking, and role-based access.

This repository contains the implementation handoff package, the edited live Power Apps source, and a runnable local prototype for quick UI and workflow review.

## Repository Contents

- `powerapp/BUILD_GUIDE.md` - exact Power Apps build steps, screen list, controls, and formulas.
- `powerapp/formulas/` - Power Fx formulas for app startup, navigation, validation, incident creation, assignment, and response updates.
- `powerapp/live-source/` - unpacked source from the latest FireSync Canvas app export.
- `powerapp/screens/screen-inventory.md` - screen-by-screen mapping from Figma to Power Apps controls.
- `sharepoint/schema.json` - SharePoint list schema for the five backend lists.
- `sharepoint/sample-data/` - starter CSV rows for demo and testing.
- `tests/TestStudioPlan.md` - Test Studio plan mapped to AC1-AC10.
- `docs/MonitorAccessibilityChecklist.md` - Monitor and accessibility evidence checklist.
- `prototype/` - local browser prototype matching the Power Apps workflows and Figma visual direction.

## Current Build Status

The latest exported app was unpacked, edited, packed, and unpack-verified with Power Platform CLI 2.7.4. Generated binary packages are kept out of Git and are available locally:

- `D:\HUIHOOJ PLACE HELLO\USYD\ELEC1005\FireSync_PowerApp_FIGMA_FULL_v4.msapp`
- `D:\HUIHOOJ PLACE HELLO\USYD\ELEC1005\FireSync_PowerApp_FIGMA_FULL_v4.zip`

Use the `.zip` package to update the existing Power App through Power Apps import. Use the `.msapp` if opening directly in Power Apps Studio.

The live exported app currently connects to three SharePoint lists: `Account details`, `Incident_1`, and `Assignment`. Equipment blocking is implemented as an in-app collection in `App.OnStart` so the unavailable-equipment rule can be demonstrated without changing the current SharePoint backend.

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

1. Import `FireSync_PowerApp_FIGMA_FULL_v4.zip` into Power Apps and choose create-as-new for a safe test app, or update only after the test app is verified.
2. Confirm the three SharePoint data sources reconnect: `Account details`, `Incident_1`, and `Assignment`.
3. Open the app in Studio and run `App.OnStart`.
4. Test volunteer sign in, availability update, incident report, assignment response, and captain assignment.
5. Run Test Studio cases in `tests/TestStudioPlan.md`.
6. Capture Monitor/accessibility evidence using `docs/MonitorAccessibilityChecklist.md`.

## Submission Notes

For GitHub submission, include this full repository plus either:

- the exported `.msapp` from Power Apps Studio, or
- the Git-integrated Canvas app source produced by Power Platform.

Keep screenshots and Monitor evidence with the final Confluence export so the implementation and documentation stay aligned.
