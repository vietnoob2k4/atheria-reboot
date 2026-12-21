import { BAR_FURNITURE } from './art/maps/bar-art.js';
import { PRISON_FURNITURE } from './art/maps/prison-art.js';
import { DOJO_FURNITURE } from './art/maps/dojo-art.js';
import { MODERN_ROOM, MODERN_PLATFORMS, modernBlocked } from './art/maps/modern-room-art.js';
import { HALL_ROOM, HALL_PLATFORMS, hallBlocked } from './art/maps/hall-art.js';
import { STREET_ROOM, STREET_PLATFORMS, streetBlocked } from './art/maps/street-art.js';
import { MAINHOUSE_ROOM, MAINHOUSE_PLATFORMS, mainhouseBlocked } from './art/maps/mainhouse-art.js';
import { BACKFORREST_ROOM, BACKFORREST_PLATFORMS, BACKFORREST_CAVE_GATE, backforrestBlocked } from './art/maps/backforrest-art.js';
import { BACKFORREST_WEST_ROOM, BACKFORREST_WEST_PLATFORMS, backforrestWestBlocked } from './art/maps/backforrest-west-art.js';
import { CAVE_SIDE_ROOM, CAVE_SIDE_PLATFORMS, caveSideBlocked } from './art/maps/cave-side-art.js';
import { MAINHOUSE_INSIDE_ROOM, MAINHOUSE_INSIDE_PLATFORMS, mainhouseInsideBlocked } from './art/maps/mainhouse-inside-art.js';
import { VILLAGE_SIDE_ROOM, VILLAGE_SIDE_PLATFORMS, villageSideBlocked } from './art/maps/village-side-art.js';
import { FORREST_SIDE_ROOM, FORREST_SIDE_PLATFORMS, forrestSideBlocked } from './art/maps/forrest-side-art.js';
import { CITY_SIDE_ROOM, CITY_SIDE_PLATFORMS, citySideBlocked, CITY_PRISON_GATE } from './art/maps/city-side-art.js';
import { CITY_EAST_ROOM, CITY_EAST_PLATFORMS, cityEastBlocked, CITY_COLOSSEUM_GATE } from './art/maps/city-east-art.js';
import { STREET_BAR_ROOM, STREET_BAR_PLATFORMS, streetBarBlocked } from './art/maps/street-bar-art.js';
import { BAR_SIDE_ROOM, BAR_SIDE_PLATFORMS, barSideBlocked } from './art/maps/bar-side-art.js';
import { ROOF_ROOM, ROOF_PLATFORMS, roofBlocked } from './art/maps/roof-art.js';
import { PRISON_SIDE_ROOM, PRISON_SIDE_PLATFORMS, PRISON_SEWER_GATE, prisonSideBlocked } from './art/maps/prison-side-art.js';
import { SEWER_SIDE_ROOM, SEWER_SIDE_PLATFORMS, sewerSideBlocked } from './art/maps/sewer-side-art.js';
import { COLOSSEUM_SIDE_ROOM, COLOSSEUM_SIDE_PLATFORMS, colosseumSideBlocked } from './art/maps/colosseum-side-art.js';
import { JUNGLE_SIDE_ROOM, JUNGLE_SIDE_PLATFORMS, jungleSideBlocked } from './art/maps/jungle-side-art.js';
import { JAPAN_SIDE_ROOM, JAPAN_SIDE_PLATFORMS, japanSideBlocked } from './art/maps/japan-side-art.js';
import { NINJA_VILLAGE_ROOM, NINJA_VILLAGE_PLATFORMS, ninjaVillageBlocked } from './art/maps/ninja-village-art.js';
import { STREET_WEST_ROOM, STREET_WEST_PLATFORMS, streetWestBlocked } from './art/maps/street-west-art.js';
import { JJK_SIDE_ROOM, JJK_SIDE_PLATFORMS, jjkSideBlocked } from './art/maps/jjk-side-art.js';
import { HELL_SIDE_ROOM, HELL_SIDE_PLATFORMS, hellSideBlocked } from './art/maps/hell-side-art.js';
export { MODERN_ROOM, MODERN_PLATFORMS, HALL_ROOM, HALL_PLATFORMS, ROOF_ROOM, ROOF_PLATFORMS, HELL_SIDE_ROOM, HELL_SIDE_PLATFORMS, STREET_ROOM, STREET_PLATFORMS, STREET_WEST_ROOM, STREET_WEST_PLATFORMS, JJK_SIDE_ROOM, JJK_SIDE_PLATFORMS, MAINHOUSE_ROOM, MAINHOUSE_PLATFORMS, BACKFORREST_ROOM, BACKFORREST_PLATFORMS, BACKFORREST_WEST_ROOM, BACKFORREST_WEST_PLATFORMS, CAVE_SIDE_ROOM, CAVE_SIDE_PLATFORMS, MAINHOUSE_INSIDE_ROOM, MAINHOUSE_INSIDE_PLATFORMS, VILLAGE_SIDE_ROOM, VILLAGE_SIDE_PLATFORMS, FORREST_SIDE_ROOM, FORREST_SIDE_PLATFORMS, CITY_SIDE_ROOM, CITY_SIDE_PLATFORMS, CITY_EAST_ROOM, CITY_EAST_PLATFORMS, STREET_BAR_ROOM, STREET_BAR_PLATFORMS, BAR_SIDE_ROOM, BAR_SIDE_PLATFORMS, PRISON_SIDE_ROOM, PRISON_SIDE_PLATFORMS, SEWER_SIDE_ROOM, SEWER_SIDE_PLATFORMS, COLOSSEUM_SIDE_ROOM, COLOSSEUM_SIDE_PLATFORMS, JUNGLE_SIDE_ROOM, JUNGLE_SIDE_PLATFORMS, JAPAN_SIDE_ROOM, JAPAN_SIDE_PLATFORMS, NINJA_VILLAGE_ROOM, NINJA_VILLAGE_PLATFORMS };
export const isSideView = p => p?.scene === 'home' && ['modern', 'hall', 'roof', 'hell_side', 'street', 'street_west', 'jjk_side', 'street_bar', 'bar_side', 'mainhouse', 'backforrest', 'backforrest_west', 'cave_side', 'mainhouse_inside', 'village_side', 'forrest_side', 'city_side', 'city_east', 'prison_side', 'sewer_side', 'colosseum_side', 'jungle_side', 'japan_side', 'ninja_village'].includes(p?.homeId);

export const SIDE_WAYPOINTS = Object.freeze([
  { id: 'side_modern', homeId: 'modern', name: 'Căn hộ 1202', spawn: MODERN_ROOM.spawn },
  { id: 'side_hall', homeId: 'hall', name: 'Hành lang căn hộ', spawn: HALL_ROOM.spawn },
  { id: 'side_roof', homeId: 'roof', name: 'Mái nhà chung cư', spawn: ROOF_ROOM.spawn },
  { id: 'side_hell', homeId: 'hell_side', name: 'Quỷ Giới', spawn: HELL_SIDE_ROOM.spawn },
  { id: 'side_street', homeId: 'street', name: 'Khu Phố (Thế Giới Thường)', spawn: STREET_ROOM.spawn },
  { id: 'side_street_west', homeId: 'street_west', name: 'Khu Phố Tây (Thế Giới Thường)', spawn: STREET_WEST_ROOM.spawn },
  { id: 'side_jjk', homeId: 'jjk_side', name: 'Lĩnh Vực Chú Thuật (JJK)', spawn: JJK_SIDE_ROOM.spawn },
  { id: 'side_street_bar', homeId: 'street_bar', name: 'Khu Phố Đêm · Quán Bar', spawn: STREET_BAR_ROOM.spawn },
  { id: 'side_bar', homeId: 'bar_side', name: 'Bên trong Quán Bar', spawn: BAR_SIDE_ROOM.spawn },
  { id: 'side_mainhouse', homeId: 'mainhouse', name: 'Aetheria · Nhà Rừng', spawn: MAINHOUSE_ROOM.spawn },
  { id: 'side_backforrest', homeId: 'backforrest', name: 'Aetheria · Khu Rừng Sau Nhà', spawn: BACKFORREST_ROOM.spawn },
  { id: 'side_backforrest_west', homeId: 'backforrest_west', name: 'Aetheria · Đền Rồng Rừng Tây', spawn: BACKFORREST_WEST_ROOM.spawn },
  { id: 'side_cave', homeId: 'cave_side', name: 'Aetheria · Hang Động Ngầm', spawn: CAVE_SIDE_ROOM.spawn },
  { id: 'side_mainhouse_inside', homeId: 'mainhouse_inside', name: 'Aetheria · Trong Nhà Gỗ', spawn: MAINHOUSE_INSIDE_ROOM.spawn },
  { id: 'side_village', homeId: 'village_side', name: 'Aetheria · Làng Ánh Dương', spawn: VILLAGE_SIDE_ROOM.spawn },
  { id: 'side_forrest', homeId: 'forrest_side', name: 'Aetheria · Khu Rừng Sói', spawn: FORREST_SIDE_ROOM.spawn },
  { id: 'side_city', homeId: 'city_side', name: 'Aetheria · Thành Phố Trung Cổ', spawn: CITY_SIDE_ROOM.spawn },
  { id: 'side_city_east', homeId: 'city_east', name: 'Aetheria · Khu Phố Đông', spawn: CITY_EAST_ROOM.spawn },
  { id: 'side_colosseum', homeId: 'colosseum_side', name: 'Aetheria · Bên Trong Đấu Trường', spawn: COLOSSEUM_SIDE_ROOM.spawn },
  { id: 'side_jungle', homeId: 'jungle_side', name: 'Aetheria · Rừng Rậm Nhiệt Đới', spawn: JUNGLE_SIDE_ROOM.spawn },
  { id: 'side_japan', homeId: 'japan_side', name: 'Aetheria · Thị Trấn Hoa Anh Đào', spawn: JAPAN_SIDE_ROOM.spawn },
  { id: 'side_ninja_village', homeId: 'ninja_village', name: 'Aetheria · Làng Ninja', spawn: NINJA_VILLAGE_ROOM.spawn },
  { id: 'side_prison', homeId: 'prison_side', name: 'Aetheria · Nhà Tù Trung Cổ', spawn: PRISON_SIDE_ROOM.spawn },
  { id: 'side_sewer', homeId: 'sewer_side', name: 'Aetheria · Cống Ngầm Nhà Tù', spawn: SEWER_SIDE_ROOM.spawn }
]);

export const SIDE_PILLARS = Object.freeze({
  street: { id: 'pillar-street', name: 'Trụ Dịch Chuyển · Khu Phố', x: 700, y: STREET_ROOM.sidewalkY },
  mainhouse: { id: 'pillar-mainhouse', name: 'Trụ Dịch Chuyển · Nhà Rừng', x: 1420, y: MAINHOUSE_ROOM.floorY },
  village_side: { id: 'pillar-village', name: 'Trụ Dịch Chuyển · Làng Ánh Dương', x: 1250, y: VILLAGE_SIDE_ROOM.floorY },
  forrest_side: { id: 'pillar-forrest', name: 'Trụ Dịch Chuyển · Khu Rừng Sói', x: 240, y: FORREST_SIDE_ROOM.floorY },
  city_side: { id: 'pillar-city', name: 'Trụ Dịch Chuyển · Thành Phố', x: 610, y: CITY_SIDE_ROOM.floorY },
  city_east: { id: 'pillar-city-east', name: 'Trụ Dịch Chuyển · Khu Phố Đông', x: 855, y: CITY_EAST_ROOM.floorY }
});

import { BAR_PORTAL, PRISON_PORTAL } from './art/maps/city-art.js';
export { BAR_PORTAL, PRISON_PORTAL };

export const DOJO_PORTAL = Object.freeze({
  door: { x: 1498, y: -1005 },
  outside: { x: 1498, y: -985 }
});

// Hero's house interior & portal logic (far-west forest home)
export const HOME = Object.freeze({
  width: 800,
  height: 600,
  spawn: { x: 400, y: 475 },
  exit: { x: 400, y: 538 },
  outside: { x: 228, y: 715 },
  door: { x: 228, y: 682 },
  building: { x: 115, y: 500, width: 225, height: 185 },
  furniture: [
    { x: 68, y: 128, w: 122, h: 154 },  // Bed
    { x: 204, y: 136, w: 62, h: 104 },  // Nightstand
    { x: 576, y: 168, w: 38, h: 98 },   // Coat rack
    { x: 626, y: 128, w: 114, h: 154 }, // Wardrobe
    { x: 72, y: 300, w: 92, h: 48 },    // Boxes
    { x: 68, y: 382, w: 166, h: 124 },  // Study desk & chair
    { x: 616, y: 332, w: 124, h: 102 }, // Bookshelf
    { x: 538, y: 348, w: 64, h: 52 },   // Beanbag
    { x: 454, y: 432, w: 152, h: 102 }  // TV console
  ]
});

export const HOME_WARDROBE = Object.freeze({
  id: 'home-wardrobe',
  name: 'Tủ đồ',
  x: 683,
  y: 306
});

export const MODERN_WARDROBE = Object.freeze({
  id: 'home-wardrobe',
  name: 'Tủ đồ',
  x: 205,
  y: 280
});

export const INSIDE_WARDROBE = Object.freeze({
  id: 'home-wardrobe',
  name: 'Tủ đồ',
  x: 470,
  y: 194
});

export function nearHomeWardrobe(p) {
  if (!p || p.scene !== 'home') return false;
  const id = p.homeId || 'player';
  const spot = id === 'modern' ? MODERN_WARDROBE : id === 'mainhouse_inside' ? INSIDE_WARDROBE : id === 'player' ? HOME_WARDROBE : null;
  return !!spot && Math.hypot(p.x - spot.x, p.y - spot.y) <= 72;
}

export const VILLAGE_HOUSES = Object.freeze([]);

export function homeBlocked(x, y, homeId = 'player') {
  if (homeId === 'modern') return modernBlocked(x, y);
  if (homeId === 'hall') return hallBlocked(x, y);
  if (homeId === 'street') return streetBlocked(x, y);
  if (homeId === 'street_west') return streetWestBlocked(x, y);
  if (homeId === 'jjk_side') return jjkSideBlocked(x, y);
  if (homeId === 'mainhouse') return mainhouseBlocked(x, y);
  if (homeId === 'backforrest') return backforrestBlocked(x, y);
  if (homeId === 'backforrest_west') return backforrestWestBlocked(x, y);
  if (homeId === 'cave_side') return caveSideBlocked(x, y);
  if (homeId === 'mainhouse_inside') return mainhouseInsideBlocked(x, y);
  if (homeId === 'village_side') return villageSideBlocked(x, y);
  if (homeId === 'forrest_side') return forrestSideBlocked(x, y);
  if (homeId === 'city_side') return citySideBlocked(x, y);
  if (homeId === 'city_east') return cityEastBlocked(x, y);
  if (homeId === 'street_bar') return streetBarBlocked(x, y);
  if (homeId === 'bar_side') return barSideBlocked(x, y);
  if (homeId === 'roof') return roofBlocked(x, y);
  if (homeId === 'hell_side') return hellSideBlocked(x, y);
  if (homeId === 'prison_side') return prisonSideBlocked(x, y);
  if (homeId === 'sewer_side') return sewerSideBlocked(x, y);
  if (homeId === 'colosseum_side') return colosseumSideBlocked(x, y);
  if (homeId === 'jungle_side') return jungleSideBlocked(x, y);
  if (homeId === 'japan_side') return japanSideBlocked(x, y);
  if (homeId === 'ninja_village') return ninjaVillageBlocked(x, y);
  if (x < 56 || x > HOME.width - 56 || y < 115 || y > HOME.height - 42) return true;
  const items = homeId === 'bar' ? BAR_FURNITURE : homeId === 'prison' ? PRISON_FURNITURE : homeId === 'dojo' ? DOJO_FURNITURE : HOME.furniture;
  for (const f of items) {
    if (x >= f.x - 14 && x <= f.x + f.w + 14 && y >= f.y - 10 && y <= f.y + f.h + 12) return true;
  }
  return false;
}

export function homePortal(p) {
  if (!p) return null;
  if (p.scene === 'home') {
    if (p.homeId === 'hall') {
      if (Math.hypot(p.x - HALL_ROOM.apartmentDoor.x, p.y - HALL_ROOM.apartmentDoor.y) <= 68) {
        return {
          id: 'modern-entry',
          name: 'Vào căn hộ 1202',
          role: 'Nhấn E để quay lại căn hộ',
          portal: true,
          x: HALL_ROOM.apartmentDoor.x,
          y: HALL_ROOM.apartmentDoor.y
        };
      }
      if (Math.hypot(p.x - HALL_ROOM.elevator.x, p.y - HALL_ROOM.elevator.y) <= 72) {
        return {
          id: 'home-exit',
          name: 'Thang máy · Xuống phố',
          role: 'Nhấn E để đi thang máy xuống Phố',
          portal: true,
          x: HALL_ROOM.elevator.x,
          y: HALL_ROOM.elevator.y
        };
      }
      const nearLanding = Math.hypot(p.x - HALL_ROOM.stairLanding.x, p.y - HALL_ROOM.stairLanding.y) <= 72;
      const nearStairs = Math.hypot(p.x - HALL_ROOM.stairExit.x, p.y - HALL_ROOM.stairExit.y) <= 72;
      if (nearLanding || nearStairs) {
        const spot = nearLanding ? HALL_ROOM.stairLanding : HALL_ROOM.stairExit;
        return {
          id: 'roof-entry',
          name: 'Cầu thang bộ · Lên mái nhà',
          role: 'Nhấn E để lên tầng thượng',
          portal: true,
          x: spot.x,
          y: spot.y
        };
      }
      return null;
    }
    if (p.homeId === 'roof') {
      const nearDoor = Math.hypot(p.x - ROOF_ROOM.exit.x, p.y - ROOF_ROOM.exit.y) <= 72;
      const nearStair = Math.hypot(p.x - ROOF_ROOM.stairExit.x, p.y - ROOF_ROOM.stairExit.y) <= 72;
      if (nearDoor || nearStair) {
        const spot = nearDoor ? ROOF_ROOM.exit : ROOF_ROOM.stairExit;
        return {
          id: 'home-exit',
          name: 'Cầu thang · Xuống hành lang',
          role: 'Nhấn E để quay lại hành lang chung cư',
          portal: true,
          x: spot.x,
          y: spot.y
        };
      }
      return null;
    }
    if (p.homeId === 'street') {
      if (Math.hypot(p.x - STREET_ROOM.elevator.x, p.y - STREET_ROOM.elevator.y) <= 72) {
        return {
          id: 'home-exit',
          name: 'Thang máy · Lên hành lang',
          role: 'Nhấn E để đi thang máy về hành lang',
          portal: true,
          x: STREET_ROOM.elevator.x,
          y: STREET_ROOM.elevator.y
        };
      }
      return null;
    }
    if (p.homeId === 'street_bar') {
      if (Math.hypot(p.x - STREET_BAR_ROOM.barDoor.x, p.y - STREET_BAR_ROOM.barDoor.y) <= 72) {
        return {
          id: 'bar-side-entry',
          name: 'Quán Bar',
          role: 'Nhấn E để vào Quán Bar',
          portal: true,
          x: STREET_BAR_ROOM.barDoor.x,
          y: STREET_BAR_ROOM.barDoor.y
        };
      }
      return null;
    }
    if (p.homeId === 'village_side' || p.homeId === 'forrest_side') return null;
    if (p.homeId === 'city_east') {
      if (Math.hypot(p.x - CITY_COLOSSEUM_GATE.x, p.y - CITY_COLOSSEUM_GATE.y) <= 84) {
        return {
          id: 'colosseum-side-entry',
          name: 'Cổng Đấu Trường',
          role: 'Nhấn E để vào bên trong Đấu Trường',
          portal: true,
          x: CITY_COLOSSEUM_GATE.x,
          y: CITY_COLOSSEUM_GATE.y
        };
      }
      return null;
    }
    if (p.homeId === 'city_side') {
      if (Math.hypot(p.x - CITY_PRISON_GATE.x, p.y - CITY_PRISON_GATE.y) <= 76) {
        return {
          id: 'prison-side-entry',
          name: 'Cổng Nhà Tù Trung Cổ',
          role: 'Nhấn E để vào nhà tù',
          portal: true,
          x: CITY_PRISON_GATE.x,
          y: CITY_PRISON_GATE.y
        };
      }
      return null;
    }
    if (p.homeId === 'mainhouse') {
      if (Math.hypot(p.x - MAINHOUSE_ROOM.door.x, p.y - MAINHOUSE_ROOM.door.y) <= 68) {
        return {
          id: 'mainhouse-inside-entry',
          name: 'Cửa nhà gỗ',
          role: 'Nhấn E để vào trong nhà',
          portal: true,
          x: MAINHOUSE_ROOM.door.x,
          y: MAINHOUSE_ROOM.door.y
        };
      }
      return null;
    }
    if (p.homeId === 'backforrest' && Math.hypot(p.x - BACKFORREST_CAVE_GATE.x, p.y - BACKFORREST_CAVE_GATE.y) <= 76) {
      return {
        id: 'cave-side-entry',
        name: 'Cửa Hang Động',
        role: 'Nhấn E để vào Hang Động',
        portal: true,
        x: BACKFORREST_CAVE_GATE.x,
        y: BACKFORREST_CAVE_GATE.y
      };
    }
    if (p.homeId === 'jjk_side' && Math.hypot(p.x - JJK_SIDE_ROOM.exit.x, p.y - JJK_SIDE_ROOM.exit.y) <= 72) {
      return {
        id: 'home-exit',
        name: 'Rời Lĩnh Vực Chú Thuật',
        role: 'Nhấn E để quay về Khu Phố Hiện Đại',
        portal: true,
        x: JJK_SIDE_ROOM.exit.x,
        y: JJK_SIDE_ROOM.exit.y
      };
    }
    if (p.homeId === 'prison_side' && Math.hypot(p.x - PRISON_SEWER_GATE.x, p.y - PRISON_SEWER_GATE.y) <= 72) {
      return {
        id: 'sewer-side-entry',
        name: 'Lối vào Cống Ngầm',
        role: 'Nhấn E để xuống Cống Ngầm',
        portal: true,
        x: PRISON_SEWER_GATE.x,
        y: PRISON_SEWER_GATE.y
      };
    }
    const exit = p.homeId === 'modern' ? MODERN_ROOM.exit : p.homeId === 'mainhouse_inside' ? MAINHOUSE_INSIDE_ROOM.exit : p.homeId === 'bar_side' ? BAR_SIDE_ROOM.exit : p.homeId === 'prison_side' ? PRISON_SIDE_ROOM.exit : p.homeId === 'sewer_side' ? SEWER_SIDE_ROOM.exit : p.homeId === 'cave_side' ? CAVE_SIDE_ROOM.exit : p.homeId === 'colosseum_side' ? COLOSSEUM_SIDE_ROOM.exit : p.homeId === 'hell_side' ? HELL_SIDE_ROOM.exit : HOME.exit;
    const nearExit = p.homeId === 'prison_side'
      ? (Math.hypot(p.x - exit.x, p.y - exit.y) <= 84 || Math.hypot(p.x - exit.x, p.y - PRISON_SIDE_ROOM.floorY) <= 84)
      : (p.homeId === 'sewer_side' || p.homeId === 'cave_side')
        ? (Math.hypot(p.x - exit.x, p.y - exit.y) <= 78 || Math.hypot(p.x - exit.x, p.y - CAVE_SIDE_ROOM.floorY) <= 78)
        : Math.hypot(p.x - exit.x, p.y - exit.y) <= 72;
    if (nearExit) {
      return {
        id: 'home-exit',
        name: p.homeId === 'bar' || p.homeId === 'bar_side' ? 'Ra khỏi quán bar' : p.homeId === 'prison' || p.homeId === 'prison_side' ? 'Ra khỏi nhà tù' : p.homeId === 'sewer_side' ? 'Quay lại Nhà Tù' : p.homeId === 'cave_side' ? 'Ra khỏi Hang Động' : p.homeId === 'colosseum_side' ? 'Ra khỏi Đấu Trường' : p.homeId === 'hell_side' ? 'Quay lại Sân Thượng' : p.homeId === 'dojo' ? 'Ra khỏi võ đường' : p.homeId === 'modern' ? 'Ra hành lang căn hộ' : p.homeId === 'mainhouse_inside' ? 'Ra ngoài nhà gỗ' : 'Ra khỏi nhà',
        role: p.homeId === 'bar' || p.homeId === 'prison' || p.homeId === 'dojo' ? 'Nhấn E để ra Thành Phố' : p.homeId === 'prison_side' ? 'Nhấn E để ra Thành Phố Trung Cổ' : p.homeId === 'sewer_side' ? 'Nhấn E để trở về Nhà Tù Trung Cổ' : p.homeId === 'cave_side' ? 'Nhấn E để quay lại Khu Rừng Sau Nhà' : p.homeId === 'hell_side' ? 'Nhấn E để trở về sân thượng' : p.homeId === 'bar_side' ? 'Nhấn E để ra Khu Phố Đêm' : p.homeId === 'modern' ? 'Nhấn E để ra hành lang' : p.homeId === 'mainhouse_inside' ? 'Nhấn E để ra khu rừng Aetheria' : 'Nhấn E để ra khu rừng',
        portal: true,
        x: exit.x,
        y: p.homeId === 'prison_side' && Math.abs(p.y - PRISON_SIDE_ROOM.floorY) <= 50 ? PRISON_SIDE_ROOM.floorY : exit.y
      };
    }
    return null;
  }
  if (Math.hypot(p.x - BAR_PORTAL.door.x, p.y - BAR_PORTAL.door.y) <= 76) {
    return { id: 'bar-entry', name: 'Quán Bar', role: 'Nhấn E để vào quán bar', portal: true, x: BAR_PORTAL.door.x, y: BAR_PORTAL.door.y };
  }
  if (Math.hypot(p.x - PRISON_PORTAL.door.x, p.y - PRISON_PORTAL.door.y) <= 76) {
    return { id: 'prison-entry', name: 'Nhà Tù Thành Phố', role: 'Nhấn E để vào nhà tù', portal: true, x: PRISON_PORTAL.door.x, y: PRISON_PORTAL.door.y };
  }
  if (Math.hypot(p.x - DOJO_PORTAL.door.x, p.y - DOJO_PORTAL.door.y) <= 76) {
    return { id: 'dojo-entry', name: 'Võ Đường Thành Phố', role: 'Nhấn E để vào võ đường', portal: true, x: DOJO_PORTAL.door.x, y: DOJO_PORTAL.door.y };
  }
  if (Math.hypot(p.x - HOME.door.x, p.y - HOME.door.y) <= 76) {
    return { id: 'home-entry', name: 'Nhà của bạn', role: 'Nhấn E để vào nhà', portal: true, x: HOME.door.x, y: HOME.door.y };
  }
  return null;
}

export function paintHome(c) {
  if (!c) return;
  const r = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); };

  // Outer void & stone walls
  r(0, 0, HOME.width, HOME.height, '#141720');
  r(34, 40, HOME.width - 68, HOME.height - 72, '#3d2f28');
  r(44, 50, HOME.width - 88, 66, '#6e5645');
  r(44, 112, HOME.width - 88, 6, '#2b201b');

  // Wooden plank floor
  r(44, 118, HOME.width - 88, HOME.height - 158, '#9b744d');
  for (let y = 118; y < HOME.height - 40; y += 22) {
    r(44, y, HOME.width - 88, 2, '#7d5a39');
    for (let x = 44 + ((y / 22) % 2) * 48; x < HOME.width - 44; x += 96) {
      r(x, y, 2, 22, '#7d5a39');
    }
  }

  // Central woven rug
  r(265, 215, 270, 175, '#7c3238');
  r(275, 225, 250, 155, '#9d4249');
  r(285, 235, 230, 135, '#c29258');
  r(295, 245, 210, 115, '#8e383f');

  // Fireplace on north wall
  r(350, 56, 100, 62, '#5a5f68');
  r(366, 76, 68, 42, '#241b1a');
  r(378, 92, 44, 22, '#e86f2c');
  r(388, 96, 24, 16, '#ffd257');

  // Windows on north wall
  for (const wx of [155, 585]) {
    r(wx, 62, 62, 40, '#2c221d');
    r(wx + 4, wx === 155 ? 66 : 66, 54, 32, '#82c5df');
    r(wx + 29, 66, 4, 32, '#2c221d');
    r(wx + 4, 80, 54, 4, '#2c221d');
  }

  // Bed (top-left)
  r(95, 120, 128, 155, '#593c28');
  r(103, 128, 112, 44, '#e9dfd1');
  r(103, 168, 112, 98, '#3f688a');
  r(103, 168, 112, 10, '#5a8ab0');

  // Wardrobe (top-right)
  r(626, 128, 114, 154, '#412a20');
  r(632, 135, 48, 139, '#794b31');
  r(685, 135, 48, 139, '#794b31');
  r(670, 201, 5, 10, '#e2bb67');
  r(689, 201, 5, 10, '#e2bb67');

  // Dining table (center)
  r(330, 240, 140, 82, '#69462d');
  r(336, 246, 128, 66, '#8c603e');
  r(364, 262, 20, 18, '#d9cfa8');
  r(418, 266, 16, 14, '#e8a846');

  // Storage chest (bottom-left)
  r(95, 360, 90, 65, '#5c3c24');
  r(95, 384, 90, 6, '#c9a653');
  r(134, 378, 12, 18, '#e3c46b');

  // Desk (bottom-right)
  r(605, 350, 100, 88, '#62422b');
  r(612, 356, 86, 68, '#855a3b');
  r(640, 368, 30, 22, '#efe3bf');

  // Exit doormat at bottom center
  r(356, 526, 88, 30, '#4f3828');
  r(362, 530, 76, 22, '#b9834d');
  c.fillStyle = '#fff1cf';
  c.font = 'bold 11px sans-serif';
  c.textAlign = 'center';
  c.fillText('LỐI RA [E]', HOME.exit.x, HOME.exit.y + 4);
}
