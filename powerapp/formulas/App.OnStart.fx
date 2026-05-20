// App.OnStart
Set(gblColorPrimary, ColorValue("#6e0000"));
Set(gblColorPrimaryDark, ColorValue("#4b0000"));
Set(gblColorInk, ColorValue("#1b1c1c"));
Set(gblColorTextBrown, ColorValue("#5b403c"));
Set(gblColorSurface, Color.White);
Set(gblColorSoftRed, ColorValue("#fee2e2"));
Set(gblColorBorder, ColorValue("#e3e2e2"));
Set(gblTouchMin, 44);
Set(gblCaptainDemoId, "12345678");

ClearCollect(colUsers, Users);
ClearCollect(colVolunteers, Volunteers);
ClearCollect(colIncidents, SortByColumns(Incidents, "CreatedAt", SortOrder.Descending));
ClearCollect(colAssignments, Assignments);
ClearCollect(colEquipment, Equipment);

Set(
    gblCurrentUser,
    LookUp(colUsers, Lower(Email) = Lower(User().Email))
);

If(
    IsBlank(gblCurrentUser),
    Set(gblRole, "Volunteer");
    Set(gblAccessMessage, "Demo mode: no matching user record found, continuing as Volunteer."),
    Set(gblRole, Coalesce(gblCurrentUser.Role.Value, gblCurrentUser.Role));
    Set(gblVolunteer, LookUp(colVolunteers, VolunteerID = gblCurrentUser.LinkedVolunteerID));
    Set(gblAccessMessage, Blank())
);

Set(gblSelectedIncident, First(Filter(colIncidents, Coalesce(Status.Value, Status) = "Active" || Coalesce(Status.Value, Status) = "Open")));
Set(gblLastIncidentCreated, Blank());
Set(gblLastAssignmentCreated, Blank());
