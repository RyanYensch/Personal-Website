import type { Project } from "../../types/projects";
import { Physics3D } from "./3dPhysics";
import { EReuseHacks2026 } from "./browserAiDetector";
import { CodingEscapeRoom } from "./codingEscapeRoom";
import { CSGOSecurityProject } from "./csgoSecurity";
import { DiscordBot } from "./discordBot";
import { DungeonMania } from "./dungeonMania";
import { FreeRooms } from "./freeRooms";
import { FreeRoomsScrapers } from "./freeRoomsScraper";
import { GameSwipe } from "./gameSwipe";
import { ProfileWebsite } from "./oldProfile";
import { PersonalWebsite } from "./personalWebsite";
import { RouletteSimulator } from "./roulette";
import { SpellCastSolver } from "./spellCast";
import { Toohak } from "./toohak";

export const projects: Project[] = [
    PersonalWebsite,
    DiscordBot,
    FreeRooms,
    FreeRoomsScrapers,
    EReuseHacks2026,
    Toohak,
    DungeonMania,
    CSGOSecurityProject,
    GameSwipe,
    Physics3D,
    CodingEscapeRoom,
    SpellCastSolver,
    ProfileWebsite,
    RouletteSimulator
]