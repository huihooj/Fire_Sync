// btnSignIn.OnSelect
Refresh(Users);
Set(gblCurrentUser, LookUp(Users, Lower(Email) = Lower(txtEmail.Text)));
If(
    IsBlank(gblCurrentUser),
    Set(gblRole, "Volunteer");
    Set(gblAccessMessage, "Demo mode: email not found. Continuing as Volunteer.");
    Navigate(scrRoleSelection, ScreenTransition.Fade),
    Set(gblRole, Coalesce(gblCurrentUser.Role.Value, gblCurrentUser.Role));
    Set(gblVolunteer, LookUp(Volunteers, VolunteerID = gblCurrentUser.LinkedVolunteerID));
    Set(gblAccessMessage, Blank());
    Navigate(scrRoleSelection, ScreenTransition.Fade)
);

// btnRoleVolunteer.OnSelect
If(
    IsBlank(gblVolunteer) && !IsBlank(gblCurrentUser.LinkedVolunteerID),
    Set(gblVolunteer, LookUp(Volunteers, VolunteerID = gblCurrentUser.LinkedVolunteerID))
);
Navigate(scrVolunteerHome, ScreenTransition.Cover);

// btnRoleCaptain.OnSelect
If(
    gblRole = "Captain",
    Navigate(scrCaptainId, ScreenTransition.Cover),
    Set(gblAccessMessage, "Captain dashboard is restricted to captain accounts.");
    Notify("Captain dashboard is restricted to captain accounts.", NotificationType.Error)
);

// btnCaptainIdEnter.OnSelect
If(
    txtCaptainId.Text = gblCaptainDemoId && gblRole = "Captain",
    Set(gblAccessMessage, Blank());
    Navigate(scrCaptainHome, ScreenTransition.Cover),
    Set(gblAccessMessage, "Invalid captain ID or insufficient role permission.");
    Notify("Invalid captain ID or insufficient role permission.", NotificationType.Error)
);

// Shared captain guard for captain-only screen OnVisible
If(
    gblRole <> "Captain",
    Notify("Captain access only.", NotificationType.Error);
    Navigate(scrRoleSelection, ScreenTransition.UnCover)
);
