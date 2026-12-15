# API Contract: REST and WebSocket

## General rules

- Base path: `/api/v1`.
- JSON for commands and ordinary responses.
- Public geometries use GeoJSON `Feature`/`FeatureCollection` in EPSG:4326.
- Errors use `application/problem+json` with `type`, `title`, `status`, `detail`
  and `instance`.
- Mutating requests require an authenticated actor and an idempotency key when
  they create a simulation, route calculation, decision or report.
- JWT claims are validated before authorization; roles are enforced server-side.

## Endpoints

| Method | Path | Purpose | Success |
|---|---|---|---|
| GET | `/campus/elements` | Query visible campus elements | 200 GeoJSON |
| GET | `/layers` | List layers and legends | 200 |
| GET | `/sensors` | List source status and latest valid reading | 200 |
| GET | `/telemetry` | Query historical measurements | 200 paginated |
| POST | `/simulations` | Create earthquake, ashfall or flood job | 202 job |
| GET | `/simulations/{id}` | Read job state and result reference | 200 |
| POST | `/routes` | Calculate an evacuation route | 202 job |
| GET | `/routes/{id}` | Read route, warnings and state | 200 |
| GET | `/alerts` | List active or historical alerts | 200 |
| PATCH | `/alerts/{id}` | Acknowledge, resolve or dismiss an alert | 200 |
| POST | `/decisions` | Record selected alternative | 201 |
| POST | `/reports` | Generate a period report | 202 job |
| GET | `/reports/{id}` | Read a completed report | 200 |

## Simulation command

```json
{
  "scenario_type": "earthquake",
  "parameters": {"intensity": 6.5},
  "requested_by": "actor-uuid"
}
```

The response is `202 Accepted` with `job_id`, `status: "queued"` and a status URL.
Invalid parameters return `400`; unavailable dependencies return `503`; a
completed job returns its result reference and audit metadata.

## Route command

```json
{
  "origin": {"type": "Point", "coordinates": [-78.44, -0.31]},
  "destination": {"type": "Point", "coordinates": [-78.43, -0.30]},
  "scenario_id": "uuid",
  "criteria": ["safety", "time", "distance"],
  "algorithm": "a_star"
}
```

The result contains route geometry, ordered segments, distance, estimated time,
safety level, warnings, algorithm, graph version and `status`. If no safe route
exists, the response is `200` with `status: "no_safe_route"`.

## Event stream

- Path: `/api/v1/events`.
- Envelope: `event_id`, `event_type`, `occurred_at`, `entity_type`, `entity_id`,
  `version`, `payload`.
- Event types: `telemetry.updated`, `sensor.status_changed`,
  `simulation.updated`, `route.invalidated`, `route.updated`, `alert.created`,
  `alert.updated`.
- Clients ignore duplicate events and older versions.
