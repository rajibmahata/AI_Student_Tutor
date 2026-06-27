from dataclasses import dataclass
from typing import List
from uuid import UUID, uuid4


@dataclass
class VideoScript:
    video_id: UUID
    title: str
    scenes: List['Scene']
    total_duration_seconds: int


@dataclass
class Scene:
    scene_id: int
    text: str
    image_description: str
    narration: str
    duration_seconds: int
