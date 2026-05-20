# FireSync Power Apps Build Guide

This guide turns the Figma design and assignment requirements into a Canvas app that can be built in Power Apps Studio.

## App Settings

- App type: Canvas app, phone layout.
- Orientation: portrait.
- Width/height target: mobile layout matching Figma around 402 px wide.
- Control library: classic controls for screens covered by Test Studio.
- Data sources: SharePoint lists `Users`, `Volunteers`, `Incidents`, `Assignments`, `Equipment`.

## Theme Tokens

Create these named variables in `App.OnStart`:

- `gblColorPrimary`: `ColorValue("#6e0000")`
- `gblColorPrimaryDark`: `ColorValue("#4b0000")`
- `gblColorInk`: `ColorValue("#1b1c1c")`
- `gblColorTextBrown`: `ColorValue("#5b403c")`
- `gblColorSurface`: `Color.White`
- `gblColorSoftRed`: `ColorValue("#fee2e2")`
- `gblColorBorder`: `ColorValue("#e3e2e2")`
- `gblTouchMin`: `44`

## Screens

Create these screens in this order:

1. `scrLogin`
2. `scrRoleSelection`
3. `scrCaptainId`
4. `scrVolunteerHome`
5. `scrIncidentReport`
6. `scrVolunteerAssignments`
7. `scrCaptainHome`
8. `scrIncidentDetail`
9. `scrAssignVolunteers`
10. `scrEquipment`
11. `scrTraining`
12. `scrProfile`

Use the control names from `powerapp/screens/screen-inventory.md`; the formulas assume those names.

## Build Order

1. Add SharePoint data sources.
2. Paste `App.OnStart` from `powerapp/formulas/App.OnStart.fx`.
3. Build shared header and bottom navigation controls manually on each screen.
4. Build volunteer screens and apply formulas from `powerapp/formulas/VolunteerFlows.fx`.
5. Build captain screens and apply formulas from `powerapp/formulas/CaptainFlows.fx`.
6. Add validation/error labels and bind their `Visible` properties to the variables listed in formulas.
7. Run `App.OnStart`, then test with the demo rows.

## Minimum Demo Path

For the assignment demo, these paths must work end to end:

- Volunteer logs in, reports incident, sees confirmation.
- Captain logs in, sees active incident, assigns available volunteer and in-service equipment.
- Volunteer opens assignments, accepts or declines.
- Captain sees updated assignment response.
- Captain attempts to assign out-of-service gear and gets a blocking error.
- Volunteer attempts captain access and gets an access-denied message.

## Notification Handling

If Power Automate is available, add a flow named `flow_NotifyOnIncident` triggered by new `Assignments` items. If time is limited, document it as a stub and prove the fallback through the `scrVolunteerAssignments` inbox. This still supports the assignment because pending assignments are visible in-app even if Teams/email delivery is delayed.
