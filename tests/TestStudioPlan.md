# FireSync Test Studio Plan

Use classic controls for the following paths so Test Studio can target named controls reliably.

## AC Mapping

| ID | Acceptance criterion | Automated test |
|---|---|---|
| AC1 | Incident report created with auto-filled location visible | `TC01_LogIncident_GpsVisible` |
| AC2 | Incident type dropdown saves and displays category | `TC02_IncidentType_SaveDisplay` |
| AC3 | Notifications received within 10 seconds | `TC03_AssignmentInbox_FallbackVisible`; manual Teams/email timing if flow is enabled |
| AC4 | Volunteer roster status is Available or Unavailable | `TC04_VolunteerStatusTags` |
| AC5 | Available volunteer list appears within 3 seconds | `TC05_AvailableRoster_LoadTime` |
| AC6 | Assigned volunteer name and role appear after confirmation | `TC06_AssignVolunteer_RosterUpdate` |
| AC7 | Assignment response tags are Accepted, Declined, or Pending | `TC07_AssignmentResponseTags` |
| AC8 | Out-of-service equipment is blocked | `TC08_BlockOutOfServiceEquipment` |
| AC9 | Equipment service status is InService or OutOfService | `TC09_EquipmentStatusTags` |
| AC10 | Volunteer blocked from captain dashboard | `TC10_RoleBasedAccess` |

## Test Cases

### `TC01_LogIncident_GpsVisible`

1. Sign in as `andy@firesync.demo`.
2. Navigate to `scrIncidentReport`.
3. Select `Structure Fire`, fire class `A`, enter description.
4. Tap `btnUseGps`, then `btnConfirmIncident`.
5. Assert confirmation appears and new incident has GPS or manual fallback location.

### `TC02_IncidentType_SaveDisplay`

1. Create incident with `Medical Assist`.
2. Return to home.
3. Assert the latest incident card displays `Medical Assist`.

### `TC03_AssignmentInbox_FallbackVisible`

1. Sign in as captain and deploy a volunteer.
2. Sign in as that volunteer.
3. Open `scrVolunteerAssignments`.
4. Assert the assignment appears with `Pending`.

### `TC04_VolunteerStatusTags`

1. Open volunteer home.
2. Toggle availability twice.
3. Assert label alternates only between `Status: Available` and `Status: Unavailable`.

### `TC05_AvailableRoster_LoadTime`

1. Sign in as captain.
2. Open `scrAssignVolunteers`.
3. Start timer before navigation and stop when `galAssignableVolunteers` has rows.
4. Assert elapsed time is under 3 seconds on the test connection.

### `TC06_AssignVolunteer_RosterUpdate`

1. Select active incident.
2. Select `Jordan Smith`, role `Driver`, equipment `Engine 2`.
3. Tap Deploy.
4. Open incident detail.
5. Assert Jordan Smith and Driver appear on roster.

### `TC07_AssignmentResponseTags`

1. Open volunteer assignment inbox.
2. Tap Accept.
3. Assert `Accepted`.
4. Repeat with Decline on another pending assignment and assert `Declined`.

### `TC08_BlockOutOfServiceEquipment`

1. Set `Thermal Camera` to `OutOfService`.
2. Open assignment screen.
3. Assert Thermal Camera is not present in the equipment dropdown.
4. If manually selected through a stale state, assert Deploy shows blocking error.

### `TC09_EquipmentStatusTags`

1. Open equipment screen.
2. Assert each item displays exactly `InService` or `OutOfService`.

### `TC10_RoleBasedAccess`

1. Sign in as `andy@firesync.demo`.
2. Tap Captain role.
3. Assert access-denied message appears and `scrCaptainHome` is not visible.

## Limitations To Document

- Test Studio can be brittle with modern controls; use classic input, dropdown, gallery, and button controls for test-critical screens.
- GPS and notification timing are environment-dependent; record manual evidence for Power Apps Monitor and Teams/email delivery where automation cannot assert platform timing.
