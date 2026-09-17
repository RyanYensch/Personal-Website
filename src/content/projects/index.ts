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
import { GraphWarBot } from "./graphWarBot";
import { NfcBusinessCard } from "./nfcBusinessCard";
import { ProfileWebsite } from "./oldProfile";
import { PersonalWebsite } from "./personalWebsite";
import { RouletteSimulator } from "./roulette";
import { SpellCastSolver } from "./spellCast";
import { Toohak } from "./toohak";
import { TerminalVideo } from "./terminalVideo";
import { ToolsWebsite } from "./toolsWebsite";

export const projects: Project[] = [
    PersonalWebsite,
    NfcBusinessCard,
    GraphWarBot,
    DiscordBot,
    ToolsWebsite,
    TerminalVideo,
    FreeRooms,
    FreeRoomsScrapers,
    EReuseHacks2026,
    Physics3D,
    Toohak,
    DungeonMania,
    CSGOSecurityProject,
    GameSwipe,
    CodingEscapeRoom,
    SpellCastSolver,
    ProfileWebsite,
    RouletteSimulator
]
