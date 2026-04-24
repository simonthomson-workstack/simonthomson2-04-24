# Defence imagery — sources, licences & replacement plan

This directory backs the `/partners/whg` (Defence) hidden partner page. The
React component `components/pages/partners-whg-defence.tsx` carries an
authoritative `defenceImagery` array that drives both the image map and the
on-page **Image credits & licensing** block. Keep this file in sync with that
array whenever a JPG is replaced.

## Current state

All eight files below are royalty-free **stock** photographs sourced from
Pexels and used as **stand-ins** for Defence-cleared imagery. They are
license-clean for commercial use and do not require attribution under the
Pexels licence. They do **not** depict ADF personnel, units, platforms,
rank, badge or unit identifiers.

| File                                   | Subject                              | Source            | Licence                                                                 |
| -------------------------------------- | ------------------------------------ | ----------------- | ----------------------------------------------------------------------- |
| `defence_naval_shipyard.jpg`           | Naval shipbuilding & sustainment     | Pexels            | Pexels licence (commercial use OK, attribution not required)            |
| `defence_vehicle_manufacturing.jpg`    | Vehicle & platform production        | Pexels            | Pexels licence                                                          |
| `defence_engineering_facility.jpg`     | Engineering & sustainment facility   | Pexels            | Pexels licence                                                          |
| `defence_infrastructure_works.jpg`     | Base & infrastructure works          | Pexels            | Pexels licence                                                          |
| `northern_australia_remote.jpg`        | Remote & northern operations         | Pexels            | Pexels licence                                                          |
| `defence_port_logistics.jpg`           | Port & logistics nodes               | Pexels            | Pexels licence                                                          |
| `defence_engineering_team.jpg`         | Cleared trades & specialists         | Pexels            | Pexels licence                                                          |
| `defence_aircraft_hangar.jpg`          | Aviation sustainment                 | Pexels            | Pexels licence                                                          |

## Replacement plan — preferred Defence-cleared sources

When swapping these out, keep the **same filenames** so no component imports
need to change. Update the matching entry in `defenceImagery` (in
`components/pages/partners-whg-defence.tsx`) with the new `source`,
`licence`, `attribution` text and `link`.

Recommended cleared-source channels:

1. **Australian Defence Image Library** — <https://images.defence.gov.au>
   - Free to download; commercial use generally requires written permission
     from Defence Media. Always read the specific image's terms.
2. **ASC Pty Ltd** (naval sustainment) — media/press kit on request.
3. **BAE Systems Maritime Australia** (Hunter-class) — press images.
4. **Hanwha Defence Australia** (Redback IFV, AS9 Huntsman) — press images.
5. **Rheinmetall Defence Australia** (Boxer CRV) — press images.
6. **Boeing Defence Australia** (aviation sustainment) — press images.
7. **Babcock Australasia** (training, sustainment) — press images.
8. **Defence Estate Works programme** — Department of Defence releases.

## Per-file replacement targets

| File                                 | Preferred replacement source                                          |
| ------------------------------------ | --------------------------------------------------------------------- |
| `defence_naval_shipyard.jpg`         | ASC / BAE Maritime Australia (Osborne shipyard)                       |
| `defence_vehicle_manufacturing.jpg`  | Hanwha Defence Australia (Geelong) / Rheinmetall (Redbank)            |
| `defence_engineering_facility.jpg`   | Australian Defence Image Library — sustainment / engineering bay      |
| `defence_infrastructure_works.jpg`   | Defence Estate Works programme imagery                                |
| `northern_australia_remote.jpg`      | ADIL — RAAF Tindal / Larrakeyah / northern bases                      |
| `defence_port_logistics.jpg`         | ADIL — port-of-embarkation / sustainment ops                          |
| `defence_engineering_team.jpg`       | Partner press kit (cleared trades / specialists)                      |
| `defence_aircraft_hangar.jpg`        | ADIL / Boeing Defence Australia hangar imagery                        |

## Process when adding a new image

1. Confirm the licence permits commercial use on a partner landing page,
   and capture the permission email or licence URL in your records.
2. Save the file under `public/assets/defence/` using the existing filename.
3. Update the matching entry in `defenceImagery` with accurate `source`,
   `licence`, `attribution`, and `link` values.
4. Update the table above so this manifest stays accurate.
