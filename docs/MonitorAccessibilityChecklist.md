# Monitor and Accessibility Evidence Checklist

## Power Apps Monitor Evidence

Capture screenshots or notes for:

- App start load time after `App.OnStart`.
- Data source calls to `Users`, `Volunteers`, `Incidents`, `Assignments`, and `Equipment`.
- Incident submit `Patch(Incidents, ...)` network call.
- Captain assignment `Patch(Assignments, ...)` network call.
- Screen transition from Captain Home to Assign Volunteers.

Minimum observations to include in Confluence:

- First load time on the lab connection.
- Whether SharePoint calls are batched or repeated.
- One performance improvement made, such as caching lists in collections on screen visible.
- One limitation, such as SharePoint/network latency affecting notification timing.

## Accessibility Evidence

Check these before final export:

- All tap targets on primary actions are at least 44 px high.
- Red/white and dark text/light surface combinations have readable contrast.
- Required form fields have visible labels, not placeholder-only labels.
- Error messages appear near the related action and are also sent through `Notify`.
- The app remains usable when GPS is unavailable by allowing manual location text.
- Volunteer/captain role restrictions show clear messages.
- Outdoor readability: primary action buttons use high-contrast filled red rather than low-contrast outlines.

## Screenshots To Save

- Volunteer Home with availability status.
- New Incident Report with required controls.
- Incident confirmation.
- Captain Home summary.
- Assign Volunteers with available volunteers and in-service equipment dropdown.
- Equipment list showing InService/OutOfService tags.
- Access-denied message for volunteer trying Captain route.
