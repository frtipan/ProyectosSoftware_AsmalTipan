from app.services.campus_catalog import (
    CAMPUS_ELEMENT_LABELS,
    CampusElementKind,
)


def test_campus_catalog_covers_each_required_physical_element_kind() -> None:
    required_kinds = {
        "building",
        "classroom",
        "laboratory",
        "corridor",
        "stairs",
        "road",
        "access",
        "exit",
        "safe_zone",
    }

    assert {kind.value for kind in CampusElementKind} == required_kinds
    assert set(CAMPUS_ELEMENT_LABELS) == set(CampusElementKind)
