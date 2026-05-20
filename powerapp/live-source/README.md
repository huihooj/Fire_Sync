# FireSync Live Power Apps Source

This folder contains the edited Canvas app source from the latest exported FireSync app.

## Included

- `Src/*.fx.yaml` - Power Fx screen and app formulas for the working Canvas app.
- `DataSources/*.json` - exported SharePoint list metadata for the connected lists:
  - `Account details`
  - `Incident_1`
  - `Assignment`
- `CanvasManifest.json` - screen order and app metadata.

## Current Live App Behaviour

- Volunteers can sign in, update availability, submit incident reports, view assignments, and accept or decline deployments.
- Captains are routed by role and see a real dashboard backed by SharePoint incidents, volunteers, and assignments.
- The captain dashboard filters to available volunteers only and creates pending assignment records.
- Incident submission validates required fields and stores either a typed location, device GPS text, or a fallback Sydney street.
- Equipment availability is implemented as an in-app collection in `App.OnStart` because the exported app currently connects to three SharePoint lists, not a dedicated Equipment list.

## Repack

The packaged files are generated locally and ignored by Git:

- `D:\HUIHOOJ PLACE HELLO\USYD\ELEC1005\FireSync_PowerApp_FIXED.msapp`
- `D:\HUIHOOJ PLACE HELLO\USYD\ELEC1005\FireSync_PowerApp_FIXED.zip`

The source was successfully packed and unpacked with Power Platform CLI 2.7.4 on 2026-05-21.
