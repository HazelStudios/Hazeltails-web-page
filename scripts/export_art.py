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

from entities.npc.settings import NPC_TYPES
from entities.player.settings import PLAYER_ANIMATIONS, PLAYER_COLOR, PLAYER_SPRITE_DIR
from entities.player.weapons import PLAYER_WEAPONS, Loadout
from scenes.entity_factory import standing_at
from scenes.level_scene import LevelScene
from scenes.menus import main_menu
from settings import FIXED_DT, WINDOW_SIZE
from system import input_handler
from system.sprite_sheet import SpriteSet
from ui.settings import HAZELNUT_ICON_PATH, MENU_BACKGROUND_PATH
from world.levels import LEVELS

# Screenshots of the levels. Hazel starts at "feet" (None is the start of the level) and then
# the real game runs, with each key held from the first to the second time.
SHOTS = {
    "level_1": {"level": 0, "weapon": 0, "feet": None, "keys": [("d", 0.0, 0.9), ("space", 0.35, 0.4)], "time": 0.75},
    "level_2": {"level": 1, "weapon": 0, "feet": (1960, 736), "keys": [("a", 0.0, 0.05), ("k", 0.5, 0.6)], "time": 0.75},
    "level_3": {"level": 2, "weapon": 1, "feet": (1560, 1216), "keys": [("d", 0.0, 0.05), ("k", 0.5, 0.6)], "time": 0.8},
}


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
    main_menu(lambda scene: None, lambda: None).render(screen)
    save(screen, "screenshots/menu")
    for name, shot in SHOTS.items():
        play(screen, shot)
        save(screen, f"screenshots/{name}")


def play(screen: pygame.Surface, shot: dict) -> None:
    random.seed(0)  # the stalkers rest for random times
    held: set[str] = set()
    input_handler.is_held = held.__contains__
    weapon = Loadout(shot["weapon"]).weapon
    scene = LevelScene(LEVELS[shot["level"]], weapon, lambda: None, None)
    if shot["feet"] is not None:
        scene.player.respawn_at(standing_at(shot["feet"], scene.player.rect.size))
    for step in range(round(shot["time"] / FIXED_DT)):
        now = step * FIXED_DT
        for key, start, end in shot["keys"]:
            if start <= now < end and key not in held:
                held.add(key)
                scene.handle_event(key)
            elif now >= end:
                held.discard(key)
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
