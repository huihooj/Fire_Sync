# FireSync Screen Inventory

Control names are deliberately stable for Test Studio.

## `scrLogin`

- `txtEmail`
- `txtPassword`
- `btnSignIn`
- `lblLoginError`

Behavior:

- `btnSignIn` looks up `Users.Email`.
- Unknown emails remain in volunteer mode with a warning only for demo resilience.
- Successful sign-in navigates to `scrRoleSelection`.

## `scrRoleSelection`

- `btnRoleVolunteer`
- `btnRoleCaptain`
- `lblRoleError`

Behavior:

- Volunteer continues to `scrVolunteerHome`.
- Captain routes to `scrCaptainId`.
- Volunteer pressing Captain gets clear access-denied feedback unless signed-in user role is Captain.

## `scrCaptainId`

- `txtCaptainId`
- `btnCaptainIdEnter`
- `lblCaptainIdError`

Behavior:

- Demo ID: `12345678`.
- Valid Captain role + ID navigates to `scrCaptainHome`.

## `scrVolunteerHome`

- `lblAvailabilityStatus`
- `btnToggleAvailability`
- `btnReportIncident`
- `galCurrentIncidents`
- `btnIncidentRespond`
- `navVolunteerHome`
- `navVolunteerEquipment`
- `navVolunteerTraining`
- `navVolunteerProfile`

Behavior:

- Availability patch updates the current volunteer row.
- Current incidents show active/open incidents.
- Respond opens assignment inbox.

## `scrIncidentReport`

- `txtIncidentId`
- `ddIncidentType`
- `ddFireClass`
- `txtLocationText`
- `txtDescription`
- `btnUseGps`
- `btnConfirmIncident`
- `lblIncidentError`
- `lblIncidentSuccess`

Behavior:

- Incident ID defaults to `INC-` + timestamp.
- GPS uses `Location.Latitude` and `Location.Longitude`; fallback allows manual location text.
- Required fields: type, fire class, description, and at least GPS or manual location text.

## `scrVolunteerAssignments`

- `galMyAssignments`
- `btnAcceptAssignment`
- `btnDeclineAssignment`
- `lblAssignmentUpdate`

Behavior:

- Shows assignments where `VolunteerID = gblVolunteer.VolunteerID`.
- Accept/Decline patches `Assignments.ResponseStatus`.

## `scrCaptainHome`

- `lblAvailableCount`
- `lblUnavailableCount`
- `lblRespondingCount`
- `galCaptainIncidents`
- `btnViewIncidentDetail`
- `btnAssignUnits`

Behavior:

- Summary cards count volunteer and assignment states.
- Active incident cards route to detail or assignment flow.

## `scrIncidentDetail`

- `galIncidentRoster`
- `lblIncidentStatus`
- `lblArrivedCount`
- `btnChangeRoster`

Behavior:

- Displays roster for `gblSelectedIncident`.
- `btnChangeRoster` navigates to `scrAssignVolunteers`.

## `scrAssignVolunteers`

- `txtVolunteerSearch`
- `galAssignableVolunteers`
- `ddAssignedRole`
- `ddEquipment`
- `btnDeploy`
- `lblDeployError`
- `lblDeploySuccess`

Behavior:

- Volunteer gallery filters by availability and search text.
- Equipment dropdown filters to `ServiceStatus = "InService"` and blank `AssignedIncidentID`.
- Deploy creates an assignment with `ResponseStatus = "Pending"`.

## `scrEquipment`

- `galEquipment`
- `tglEquipmentStatus`
- `lblEquipmentGuardrail`

Behavior:

- Captains can change equipment service status.
- Out-of-service equipment remains visible but cannot be selected in assignment.

## `scrTraining` and `scrProfile`

These support navigation completeness and presentation polish. They can use static summary cards if time is tight.
