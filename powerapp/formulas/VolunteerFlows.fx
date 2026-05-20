// scrVolunteerHome.OnVisible
Refresh(Volunteers);
Refresh(Incidents);
Refresh(Assignments);
ClearCollect(colVolunteers, Volunteers);
ClearCollect(colIncidents, SortByColumns(Incidents, "CreatedAt", SortOrder.Descending));
ClearCollect(colAssignments, Assignments);
If(!IsBlank(gblCurrentUser.LinkedVolunteerID), Set(gblVolunteer, LookUp(colVolunteers, VolunteerID = gblCurrentUser.LinkedVolunteerID)));

// lblAvailabilityStatus.Text
"Status: " & Coalesce(gblVolunteer.Availability.Value, gblVolunteer.Availability, "Unavailable")

// btnToggleAvailability.OnSelect
Set(
    varNextAvailability,
    If(Coalesce(gblVolunteer.Availability.Value, gblVolunteer.Availability) = "Available", "Unavailable", "Available")
);
Set(
    gblVolunteer,
    Patch(
        Volunteers,
        LookUp(Volunteers, VolunteerID = gblVolunteer.VolunteerID),
        { Availability: { Value: varNextAvailability } }
    )
);
Refresh(Volunteers);
ClearCollect(colVolunteers, Volunteers);
Notify("Availability updated to " & varNextAvailability & ".", NotificationType.Success);

// galCurrentIncidents.Items
Filter(colIncidents, Coalesce(Status.Value, Status) = "Active" || Coalesce(Status.Value, Status) = "Open" || Coalesce(Status.Value, Status) = "Resolving")

// btnReportIncident.OnSelect
Set(varIncidentId, "INC-" & Text(Now(), "yy-mm-dd-hhmmss"));
Reset(ddIncidentType);
Reset(ddFireClass);
Reset(txtLocationText);
Reset(txtDescription);
Set(varIncidentGpsLat, Location.Latitude);
Set(varIncidentGpsLng, Location.Longitude);
Set(varIncidentError, Blank());
Set(varIncidentSuccess, Blank());
Navigate(scrIncidentReport, ScreenTransition.Cover);

// btnUseGps.OnSelect
Set(varIncidentGpsLat, Location.Latitude);
Set(varIncidentGpsLng, Location.Longitude);
If(
    IsBlank(varIncidentGpsLat) || IsBlank(varIncidentGpsLng),
    Notify("GPS is unavailable. Enter the location manually.", NotificationType.Warning),
    Notify("GPS location captured.", NotificationType.Success)
);

// btnConfirmIncident.OnSelect
If(
    IsBlank(ddIncidentType.Selected.Value) ||
    IsBlank(ddFireClass.Selected.Value) ||
    IsBlank(Trim(txtDescription.Text)) ||
    (IsBlank(varIncidentGpsLat) && IsBlank(Trim(txtLocationText.Text))),
    Set(varIncidentError, "Complete incident type, fire class, description, and GPS or manual location.");
    Notify(varIncidentError, NotificationType.Error),
    Set(
        gblLastIncidentCreated,
        Patch(
            Incidents,
            Defaults(Incidents),
            {
                Title: varIncidentId,
                IncidentID: varIncidentId,
                Type: { Value: ddIncidentType.Selected.Value },
                FireClass: { Value: ddFireClass.Selected.Value },
                GPSLat: varIncidentGpsLat,
                GPSLng: varIncidentGpsLng,
                LocationText: txtLocationText.Text,
                Description: txtDescription.Text,
                ReportedBy: Coalesce(gblVolunteer.VolunteerID, "DEMO"),
                Status: { Value: "Open" },
                CreatedAt: Now()
            }
        )
    );
    Refresh(Incidents);
    ClearCollect(colIncidents, SortByColumns(Incidents, "CreatedAt", SortOrder.Descending));
    Set(varIncidentSuccess, "Incident " & varIncidentId & " submitted.");
    Notify(varIncidentSuccess, NotificationType.Success);
    Navigate(scrVolunteerHome, ScreenTransition.UnCover)
);

// scrVolunteerAssignments.OnVisible
Refresh(Assignments);
ClearCollect(colAssignments, Assignments);

// galMyAssignments.Items
SortByColumns(
    Filter(colAssignments, VolunteerID = gblVolunteer.VolunteerID),
    "AssignedAt",
    SortOrder.Descending
)

// btnAcceptAssignment.OnSelect
Patch(
    Assignments,
    LookUp(Assignments, AssignmentID = galMyAssignments.Selected.AssignmentID),
    { ResponseStatus: { Value: "Accepted" } }
);
Refresh(Assignments);
ClearCollect(colAssignments, Assignments);
Notify("Assignment accepted.", NotificationType.Success);

// btnDeclineAssignment.OnSelect
Patch(
    Assignments,
    LookUp(Assignments, AssignmentID = galMyAssignments.Selected.AssignmentID),
    { ResponseStatus: { Value: "Declined" } }
);
Refresh(Assignments);
ClearCollect(colAssignments, Assignments);
Notify("Assignment declined.", NotificationType.Success);
