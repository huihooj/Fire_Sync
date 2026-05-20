// scrCaptainHome.OnVisible
If(gblRole <> "Captain", Notify("Captain access only.", NotificationType.Error); Navigate(scrRoleSelection));
Refresh(Volunteers);
Refresh(Incidents);
Refresh(Assignments);
Refresh(Equipment);
ClearCollect(colVolunteers, Volunteers);
ClearCollect(colIncidents, SortByColumns(Incidents, "CreatedAt", SortOrder.Descending));
ClearCollect(colAssignments, Assignments);
ClearCollect(colEquipment, Equipment);

// lblAvailableCount.Text
CountRows(Filter(colVolunteers, Coalesce(Availability.Value, Availability) = "Available"))

// lblUnavailableCount.Text
CountRows(Filter(colVolunteers, Coalesce(Availability.Value, Availability) = "Unavailable"))

// lblRespondingCount.Text
CountRows(Filter(colAssignments, Coalesce(ResponseStatus.Value, ResponseStatus) = "Accepted"))

// galCaptainIncidents.Items
Filter(colIncidents, Coalesce(Status.Value, Status) = "Active" || Coalesce(Status.Value, Status) = "Open" || Coalesce(Status.Value, Status) = "Resolving")

// btnViewIncidentDetail.OnSelect
Set(gblSelectedIncident, galCaptainIncidents.Selected);
Navigate(scrIncidentDetail, ScreenTransition.Cover);

// btnAssignUnits.OnSelect
Set(gblSelectedIncident, galCaptainIncidents.Selected);
Reset(txtVolunteerSearch);
Reset(ddAssignedRole);
Reset(ddEquipment);
Set(varDeployError, Blank());
Set(varDeploySuccess, Blank());
Navigate(scrAssignVolunteers, ScreenTransition.Cover);

// scrIncidentDetail.OnVisible
If(IsBlank(gblSelectedIncident), Set(gblSelectedIncident, First(galCaptainIncidents.AllItems)));
Refresh(Assignments);
ClearCollect(colAssignments, Assignments);

// galIncidentRoster.Items
AddColumns(
    Filter(colAssignments, IncidentID = gblSelectedIncident.IncidentID),
    VolunteerName,
    LookUp(colVolunteers, VolunteerID = ThisRecord.VolunteerID).Name
)

// lblArrivedCount.Text
CountRows(Filter(colAssignments, IncidentID = gblSelectedIncident.IncidentID && Coalesce(ResponseStatus.Value, ResponseStatus) = "Accepted")) &
"/" &
CountRows(Filter(colAssignments, IncidentID = gblSelectedIncident.IncidentID))

// btnChangeRoster.OnSelect
Navigate(scrAssignVolunteers, ScreenTransition.Cover)

// scrAssignVolunteers.OnVisible
If(gblRole <> "Captain", Notify("Captain access only.", NotificationType.Error); Navigate(scrRoleSelection));
Refresh(Volunteers);
Refresh(Equipment);
Refresh(Assignments);
ClearCollect(colVolunteers, Volunteers);
ClearCollect(colEquipment, Equipment);
ClearCollect(colAssignments, Assignments);

// galAssignableVolunteers.Items
Filter(
    colVolunteers,
    Coalesce(Availability.Value, Availability) = "Available" &&
    (
        IsBlank(Trim(txtVolunteerSearch.Text)) ||
        Lower(Trim(txtVolunteerSearch.Text)) in Lower(Name) ||
        Lower(Trim(txtVolunteerSearch.Text)) in Lower(Skills)
    )
)

// ddEquipment.Items
Filter(
    colEquipment,
    Coalesce(ServiceStatus.Value, ServiceStatus) = "InService" &&
    IsBlank(AssignedIncidentID)
)

// ddAssignedRole.Items
["Driver", "Pump Operator", "First Responder", "Search and Rescue", "Scene Command", "Exterior Support", "Electrician"]

// btnDeploy.OnSelect
If(
    IsBlank(gblSelectedIncident) ||
    IsBlank(galAssignableVolunteers.Selected.VolunteerID) ||
    IsBlank(ddAssignedRole.Selected.Value),
    Set(varDeployError, "Select an incident, available volunteer, and role before deploying.");
    Notify(varDeployError, NotificationType.Error),
    If(
        !IsBlank(ddEquipment.Selected.EquipmentID) &&
        Coalesce(ddEquipment.Selected.ServiceStatus.Value, ddEquipment.Selected.ServiceStatus) <> "InService",
        Set(varDeployError, "Out-of-service equipment cannot be assigned.");
        Notify(varDeployError, NotificationType.Error),
        Set(varAssignmentId, "ASG-" & Text(Now(), "yy-mm-dd-hhmmss"));
        Set(
            gblLastAssignmentCreated,
            Patch(
                Assignments,
                Defaults(Assignments),
                {
                    Title: varAssignmentId,
                    AssignmentID: varAssignmentId,
                    IncidentID: gblSelectedIncident.IncidentID,
                    VolunteerID: galAssignableVolunteers.Selected.VolunteerID,
                    AssignedRole: { Value: ddAssignedRole.Selected.Value },
                    ResponseStatus: { Value: "Pending" },
                    AssignedAt: Now(),
                    EquipmentID: ddEquipment.Selected.EquipmentID
                }
            )
        );
        If(
            !IsBlank(ddEquipment.Selected.EquipmentID),
            Patch(
                Equipment,
                LookUp(Equipment, EquipmentID = ddEquipment.Selected.EquipmentID),
                { AssignedIncidentID: gblSelectedIncident.IncidentID }
            )
        );
        Refresh(Assignments);
        Refresh(Equipment);
        ClearCollect(colAssignments, Assignments);
        ClearCollect(colEquipment, Equipment);
        Set(varDeploySuccess, "Assignment sent with Pending response status.");
        Notify(varDeploySuccess, NotificationType.Success)
    )
);

// scrEquipment.OnVisible
Refresh(Equipment);
ClearCollect(colEquipment, Equipment);

// galEquipment.Items
SortByColumns(colEquipment, "Name", SortOrder.Ascending)

// tglEquipmentStatus.OnCheck
Patch(
    Equipment,
    LookUp(Equipment, EquipmentID = galEquipment.Selected.EquipmentID),
    { ServiceStatus: { Value: "InService" }, LastChecked: Now() }
);
Refresh(Equipment);
ClearCollect(colEquipment, Equipment);

// tglEquipmentStatus.OnUncheck
Patch(
    Equipment,
    LookUp(Equipment, EquipmentID = galEquipment.Selected.EquipmentID),
    { ServiceStatus: { Value: "OutOfService" }, LastChecked: Now() }
);
Refresh(Equipment);
ClearCollect(colEquipment, Equipment);
