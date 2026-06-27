from typing import List
from .schemas import VideoScript, Scene
from uuid import uuid4


class ScriptGenerator:
    """Generates video scripts from lesson content with scene descriptions."""

    async def generate(self, lesson_title: str, lesson_content: str, language: str) -> VideoScript:
        """Convert lesson into a structured video script with scenes."""
        scenes = self._create_scenes(lesson_title, lesson_content)
        total_duration = sum(s.duration_seconds for s in scenes)

        return VideoScript(
            video_id=uuid4(),
            title=lesson_title,
            scenes=scenes,
            total_duration_seconds=total_duration
        )

    def _create_scenes(self, title: str, content: str) -> List[Scene]:
        """Parse lesson content into sequential scenes."""
        sentences = content.split('. ')
        scenes = []
        for i, sentence in enumerate(sentences[:10]):
            scenes.append(Scene(
                scene_id=i + 1,
                text=sentence,
                image_description=f"Illustration related to: {sentence[:80]}...",
                narration=sentence,
                duration_seconds=max(5, len(sentence.split()) // 3)
            ))
        return scenes


class NarrationGenerator:
    """Generates TTS narration audio for video scenes."""

    async def generate_narration(self, text: str, language: str, voice: str = "en-IN-NeerjaNeural") -> bytes:
        """Generate speech audio from text."""
        # In production: Azure Speech TTS
        return b"narration_audio_data"


class VideoRenderer:
    """Renders scenes + narration into final MP4 video."""

    async def render(self, script: VideoScript, narration_audio: bytes) -> str:
        """Assemble scenes and audio into final video file."""
        # In production: use moviepy, ffmpeg, or Synthesia API
        output_url = f"https://storage/videos/{script.video_id}.mp4"
        return output_url


class VideoPipeline:
    """End-to-end video generation pipeline."""

    def __init__(self):
        self.script_gen = ScriptGenerator()
        self.narrator = NarrationGenerator()
        self.renderer = VideoRenderer()

    async def generate_video(self, lesson_title: str, lesson_content: str, language: str) -> dict:
        """Full pipeline: script → narration → render."""
        script = await self.script_gen.generate(lesson_title, lesson_content, language)

        all_narration = b""
        for scene in script.scenes:
            audio = await self.narrator.generate_narration(scene.narration, language)
            all_narration += audio

        video_url = await self.renderer.render(script, all_narration)

        return {
            "video_id": str(script.video_id),
            "title": script.title,
            "duration_seconds": script.total_duration_seconds,
            "scenes": len(script.scenes),
            "url": video_url,
            "status": "completed"
        }
