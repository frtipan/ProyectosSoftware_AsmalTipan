from collections.abc import Mapping
from enum import StrEnum
from types import MappingProxyType


class CampusElementKind(StrEnum):
    BUILDING = "building"
    CLASSROOM = "classroom"
    LABORATORY = "laboratory"
    CORRIDOR = "corridor"
    STAIRS = "stairs"
    ROAD = "road"
    ACCESS = "access"
    EXIT = "exit"
    SAFE_ZONE = "safe_zone"


CAMPUS_ELEMENT_LABELS: Mapping[CampusElementKind, str] = MappingProxyType(
    {
        CampusElementKind.BUILDING: "Edificio",
        CampusElementKind.CLASSROOM: "Aula",
        CampusElementKind.LABORATORY: "Laboratorio",
        CampusElementKind.CORRIDOR: "Pasillo",
        CampusElementKind.STAIRS: "Gradas",
        CampusElementKind.ROAD: "Vía",
        CampusElementKind.ACCESS: "Acceso",
        CampusElementKind.EXIT: "Salida",
        CampusElementKind.SAFE_ZONE: "Zona segura",
    }
)
