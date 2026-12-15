# MQTT Contract: Telemetry and Device Status

## Broker rules

- Mosquitto MQTT 5 over TLS; anonymous clients are disabled.
- Each physical device has a unique credential and ACL.
- ESP32 devices publish only to their own telemetry and status topics.
- QoS 1 is required; consumers are idempotent.
- The application, not the device, creates alerts, impacts or routes.

## Topics

```text
espe/v1/device/{device_id}/telemetry
espe/v1/device/{device_id}/status
espe/v1/device/{device_id}/command
espe/v1/virtual/{virtual_id}/telemetry
```

## Telemetry payload

```json
{
  "message_id": "device-sequence-or-uuid",
  "device_id": "esp32-01",
  "metric": "water_level",
  "value": 0.42,
  "unit": "m",
  "observed_at": "2026-10-19T22:00:00Z",
  "sequence": 1042,
  "location": {"lat": -0.31, "lon": -78.44}
}
```

Required fields are `message_id`, `device_id`, `metric`, `value`, `unit` and
`observed_at`. The consumer rejects inconsistent topic/payload IDs, duplicate
message IDs, invalid timestamps, out-of-order messages and out-of-range values
from current state; every rejection is persisted with its reason.

## Status payload

```json
{
  "device_id": "esp32-01",
  "state": "online",
  "observed_at": "2026-10-19T22:00:00Z",
  "firmware": "1.0.0"
}
```

Status messages are retained. Unexpected disconnects publish a Last Will with
`state: "offline"`. Retained status must expire or be replaced by a subsequent
status. A virtual fallback is selected only when the physical source is stale or
offline and the virtual source is valid and current.
