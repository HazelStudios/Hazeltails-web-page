"""Export the art of the page from the game, in the colors the game paints it.

Run it with the Python of the game, the game folder is only read:
    ../Hazeltails/venv/Scripts/python.exe scripts/export_art.py ../Hazeltails
"""
import os
import random
import sys
from pathlib import Path

if len(sys.argv) != 2:
    sys.exit("Usage: export_art.py <game folder>")
GAME_DIR = Path(sys.argv[1]).resolve()
if not (GAME_DIR / "main.py").is_file():
    sys.exit(f"{GAME_DIR} is not the folder of the game")

OUTPUT_DIR = Path(__file__).resolve().parent.parent / "static" / "img"
FAVICON_SCALE = 4

sys.dont_write_bytecode = True  # leave no __pycache__ in the game folder
os.environ["SDL_VIDEODRIVER"] = "dummy"
sys.path.insert(0, str(GAME_DIR))

import pygame

from entities.npc.npc_types import NPC_TYPES
from entities.player.loadout import PLAYER_WEAPONS
from entities.player.settings import PLAYER_ANIMATIONS, PLAYER_COLOR, PLAYER_SPRITE_DIR
from scenes.level.entity_factory import standing_at
from scenes.level.level_scene import LevelScene
from scenes.level.local_session import LocalSession
from scenes.menus.navigation import main_menu
from settings import FIXED_DT, KEY_DOWN, KEY_UP, WINDOW_SIZE
from system.graphics.sprite_sheet import SpriteSet
from system.input.input_handler import InputHandler, InputState
from system.patterns.event_queue import Event
from system.preferences import Preferences
from ui.settings import HAZELNUT_ICON_PATH, MENU_BACKGROUND_PATH
from world.level_list import LEVELS

# Screenshots of the levels. Each player starts at "feet" (None is the start of the level) and then
# the real game runs, with each key held from the first to the second time.
SHOTS = {
    "level_1": {"level": 0, "time": 0.75, "players": [
        {"weapon": 0, "feet": None, "keys": [("d", 0.0, 0.9), ("space", 0.35, 0.4)]},
    ]},
    "level_2": {"level": 1, "time": 0.75, "players": [
        {"weapon": 0, "feet": (1960, 736), "keys": [("a", 0.0, 0.05), ("k", 0.5, 0.6)]},
    ]},
    "level_3": {"level": 2, "time": 0.8, "players": [
        {"weapon": 1, "feet": (1560, 1216), "keys": [("d", 0.0, 0.05), ("k", 0.5, 0.6)]},
    ]},
    "multiplayer": {"level": 0, "time": 0.75, "players": [
        {"weapon": 0, "feet": (3350, 224), "keys": [("d", 0.0, 0.05), ("k", 0.62, 0.7)]},
        {"weapon": 1, "feet": (3250, 224), "keys": [("d", 0.0, 0.05), ("space", 0.6, 0.65)]},
    ]},
}


class ScriptedSession(LocalSession):
    """The second player of a screenshot, without a network"""

    def __init__(self):
        self.input_handler = InputHandler()

    def remote_inputs(self) -> list[InputState]:
        return [self.input_handler.sample()]


def save(image: pygame.Surface, name: str) -> None:
    path = OUTPUT_DIR / f"{name}.png"
    path.parent.mkdir(parents=True, exist_ok=True)
    pygame.image.save(image, path)


def export_strips(folder: str, sprites: SpriteSet, names: list[str]) -> None:
    for name in names:
        frames = sprites.frames[name]
        width, height = frames[0].get_size()
        strip = pygame.Surface((width * len(frames), height), pygame.SRCALPHA)
        for index, frame in enumerate(frames):
            strip.blit(frame, (index * width, 0))
        save(strip, f"{folder}/{name}")


def export_sprites() -> None:
    hazel = SpriteSet(PLAYER_SPRITE_DIR, PLAYER_ANIMATIONS, None, PLAYER_COLOR)
    export_strips("hazel", hazel, ["idle", "walk", "attack"])
    for kind, names in (("stalker", ["idle", "run", "attack"]), ("shooter", ["idle", "attack"])):
        settings = NPC_TYPES[kind]
        art = settings["sprites"]
        export_strips(kind, SpriteSet(art["directory"], art["clips"], None, settings["color"]), names)


def export_icons() -> None:
    hazelnut = pygame.image.load(HAZELNUT_ICON_PATH).convert_alpha()
    for weapon in PLAYER_WEAPONS:
        save(pygame.image.load(weapon.icon).convert_alpha(), f"ui/{weapon.icon.stem}")
    save(pygame.transform.scale_by(hazelnut, FAVICON_SCALE), "favicon")
    save(pygame.image.load(MENU_BACKGROUND_PATH), "ui/menu_background")


def export_screenshots(screen: pygame.Surface) -> None:
    main_menu(lambda scene: None, lambda: None, Preferences()).render(screen)
    save(screen, "screenshots/menu")
    for name, shot in SHOTS.items():
        play(screen, shot)
        save(screen, f"screenshots/{name}")


def play(screen: pygame.Surface, shot: dict) -> None:
    random.seed(0)  # the stalkers rest for random times
    players = shot["players"]
    session = ScriptedSession()
    weapons = [PLAYER_WEAPONS[player["weapon"]] for player in players]
    scene = LevelScene(LEVELS[shot["level"]], weapons, lambda: None, None, session=session)
    for hazel, player in zip(scene.roster.players, players):
        if player["feet"] is not None:
            hazel.respawn_at(standing_at(player["feet"], hazel.rect.size))
    held: set[tuple[int, str]] = set()
    for step in range(round(shot["time"] / FIXED_DT)):
        now = step * FIXED_DT
        for index, (player, receiver) in enumerate(zip(players, (scene, session.input_handler))):
            for key, start, end in player["keys"]:
                if start <= now < end and (index, key) not in held:
                    held.add((index, key))
                    receiver.handle_event(Event(KEY_DOWN, key))
                elif now >= end and (index, key) in held:
                    held.discard((index, key))
                    receiver.handle_event(Event(KEY_UP, key))
        scene.update(FIXED_DT)
    scene.render(screen)


def main() -> None:
    pygame.init()
    screen = pygame.display.set_mode(WINDOW_SIZE)
    export_sprites()
    export_icons()
    export_screenshots(screen)
    pygame.quit()


main()
