import { MAPS, mapAt } from './maps.js';
import { COLOSSEUM_CHALLENGE, ROMAN_CHALLENGERS } from './art/maps/colosseum-side-art.js';
import { HOME, MODERN_ROOM, HALL_ROOM, ROOF_ROOM, STREET_ROOM, PRISON_SIDE_ROOM, COLOSSEUM_SIDE_ROOM, SIDE_WAYPOINTS, isSideView } from './home.js';
import { drawGearIcon, isHeroSheetReady } from './art/chars/hero-art.js';
import { GEAR, GEAR_SLOTS, WARDROBE_SKINS, gearDefense } from './equipment.js';
import { inventoryView, drawPortrait, statIcon } from './profile-ui.js';
import { ATTRIBUTES, attributeBonus } from './attributes.js';
import { PETS } from './pets.js';
import { drawPet } from './art/enemies/pet-art.js';
import { WORLD, OGRE_CAMP, NPCS, WAYPOINTS } from './world.js';
import { controlKey, pressControl, MOVEMENT_KEYS } from './controls.js';
import { WEAPONS, weaponSoldBy, equippedWeapon, weaponId, ownedWeapons, attackDamage } from './weapons.js';
import { drawWeapon, loadAkSprite, loadIronSwordSprite } from './art/items/weapon-art.js';
import { drawWeaponDealer, loadWeaponDealer } from './art/chars/weapon-dealer-art.js';
import { drawMerchant, loadMerchantSprite } from './art/chars/merchant-art.js';
import { paintHealthPotionIcons } from './art/items/potion-art.js';
import { paintEnergyShieldIcon } from './art/items/shield-art.js';
import { paintFlurrySlashIcon } from './art/items/flurry-slash-art.js';
import { Network } from './network.js';
import { Game, readSave, maxHp, maxMp, nextXp, SKILLS, SHOP, PRODUCE_SHOP, dayKey } from './engine.js';
import { daylight, worldSeconds } from './daylight.js';
import { Renderer } from './render.js';
import { wardrobeSkinImage } from './art/chars/wardrobe-art.js';
import { npcPortraitHtml } from './npc-portraits.js';
const $ = id => document.getElementById(id),
  modal = $('modal'),
  modalContent = $('modal-content');
let content = modalContent;
let portraitKey = '';
let npcDrawer = false, renderingShop = false, activeShopId = null;
const SHOP_NPCS = { weapondealer: { name: "Người buôn vũ khí", intro: "Tôi có AK nếu bạn cần vũ khí tầm xa." }, merchant: { name: "Orin", intro: "Tôi có bình máu và kiếm cho chuyến đi của bạn." }, blacksmith: { name: "Thợ rèn", intro: "Rèn vũ khí sắc bén cho hành trình của bạn." }, smith: { name: "Gorn", intro: "Mũ, giáp, áo choàng và giày cho hành trình của bạn." }, alchemist: { name: "Mira", intro: "Chuẩn bị bình máu và mana trước khi lên đường." }, petkeeper: { name: "An", intro: "Tìm một người bạn nhỏ cùng khám phá thế giới." }, stable: { name: "Dũng", intro: "Thuê ngựa và chuẩn bị cho những chuyến đi xa." } };
let activeScreen = 'lobby', profileTab = 'character', embeddedProfile = false;
function showScreen(name) {
  resetStick();
  document.body.classList.toggle('playing', name === 'world');
  document.body.classList.toggle('in-lobby', name === 'lobby');
  $('utility-menu').hidden = true; $('utility-toggle').setAttribute('aria-expanded', 'false');
  $('chat-drawer').hidden = true;
  if (name === 'status') { panel(profileTab); return; }
  activeScreen = name; heldAttack = false; game.keys.clear(); game.analog = null; game.target = null;
  game.paused = name !== 'world' || modal.open;
  for (const id of ['lobby', 'world', 'status', 'shop']) $(id + '-screen').hidden = id !== name;
  document.querySelectorAll('[data-screen]').forEach(b => b.classList.toggle('selected', b.dataset.screen === name));
  if (name !== 'shop') { $('shop-content').replaceChildren(); activeShopId = null; }
  if (name !== 'status') $('profile-content').replaceChildren();
  if (network.online) network.tick();
  window.dispatchEvent(new Event('resize'));
}

let storage;
try {
  storage = window.localStorage;
} catch {
  storage = {
    getItem: () => null,
    setItem: () => {
      throw Error('unavailable');
    }
  };
}
let toastTimer,
  sound = false,
  audio;
function log(text) {
  const line = document.createElement('div');
  line.textContent = `[${new Date().toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit'
  })}] ${text}`;
  $('chat-log').append(line);
  while ($('chat-log').children.length > 50) $('chat-log').firstChild.remove();
  $('chat-log').scrollTop = 100000;
  $('message-ticker').textContent = [...$('chat-log').children].slice(-6).map(line => line.textContent).join('     ✦     ');
}
function toast(text) {
  $('toast').textContent = text;
  $('toast').classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('visible'), 3400);
}
function tone() {
  if (!sound) return;
  try {
    audio ??= new AudioContext();
    const o = audio.createOscillator(),
      g = audio.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(320, audio.currentTime);
    o.frequency.exponentialRampToValueAtTime(100, audio.currentTime + .1);
    g.gain.setValueAtTime(.05, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .12);
    o.connect(g);
    g.connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + .13);
  } catch { }
}
let duelTimer;
function showDuelBanner(raw) {
  let info;
  try { info = JSON.parse(raw); } catch { return; }
  const box = $('duel-banner');
  $('duel-text').textContent = `⚔ ${info.fromName} muốn thách đấu với bạn!`;
  box.hidden = false;
  clearTimeout(duelTimer);
  duelTimer = setTimeout(() => { box.hidden = true; }, 15000);
  $('duel-accept').onclick = () => {
    clearTimeout(duelTimer);
    box.hidden = true;
    network.send('duel-respond', { fromId: info.fromId, accept: true });
  };
  $('duel-decline').onclick = () => {
    clearTimeout(duelTimer);
    box.hidden = true;
    network.send('duel-respond', { fromId: info.fromId, accept: false });
  };
}
const game = new Game(readSave(storage), (type, text) => {
  if (type === 'duel-invite') showDuelBanner(text);
  if (type === 'toast') {
    toast(text);
    log(text);
  }
  if (type === 'log') log(text);
  if (type === 'npc') npcPanel(text);
  if (type === 'waypoint') waypointPanel();
  if (type === 'sound') tone();
});
game.dismissCompanions();
// Build the expanded hotbar from the same definitions used by the server.
const skillsBar = document.querySelector('.skills');
const SKILL_ICON_IDX = { whirl: 0, flame: 1, frost: 2, thunder: 3, nova: 4, radiance: 5, orbitSaw: 6, tramKich: 7, hellSlash: 8, meteorRain: 9, infernoNova: 10 };
for (const [id, skill] of Object.entries(SKILLS)) {
  let button = document.querySelector(`[data-action="${id}"]`);
  const iconHtml = skill.shieldHp
    ? '<canvas class="energy-shield-icon" width="32" height="32" aria-hidden="true"></canvas>'
    : id === 'flurrySlash'
      ? '<canvas class="flurry-slash-icon" width="32" height="32" aria-hidden="true"></canvas>'
      : Object.hasOwn(SKILL_ICON_IDX, id) ? `<span class="skill-icon-img" style="--i:${SKILL_ICON_IDX[id]}"></span>` : skill.icon;
  if (!button) {
    button = document.createElement('button');
    button.className = `skill ${id}`;
    button.dataset.action = id;
    button.innerHTML = `<kbd>${skill.key}</kbd>${iconHtml}<small>${skill.name}</small><span class="skill-cost">${skill.mp} MP</span><i id="cool-${id}"></i>`;
    skillsBar.insertBefore(button, document.querySelector('[data-action="potion"]'));
  } else if (id === 'blacksmith') {
    open(`<div class="eyebrow">LÒ RÈN · THỢ RÈN</div><h2>Kho vũ khí của Thợ rèn</h2><p>Bạn có <b class="gold">${goldLabel()} vàng</b>. Mua để sở hữu; chọn Trang bị trong túi đồ để đổi vũ khí. Mỗi nhân vật chỉ cầm một món.</p><div class="items weapon-grid">${Object.keys(WEAPONS).filter(wId => weaponSoldBy(wId, 'blacksmith')).map(wId => weaponCard(wId, true)).join('')}</div>`);
    bindWeapons(() => npcPanel('blacksmith'));
  } else {
    button.innerHTML = `<kbd>${skill.key}</kbd>${iconHtml}<small>${skill.name}</small><span class="skill-cost">${skill.mp} MP</span><i id="cool-${id}"></i>`;
  }
  if (skill.shieldHp) paintEnergyShieldIcon(button.querySelector('canvas'));
  if (id === 'flurrySlash') paintFlurrySlashIcon(button.querySelector('canvas'));
  if (skill.weaponKind) button.hidden = equippedWeapon(game.p).kind !== skill.weaponKind;
  button.title = `${skill.name} · ${skill.mp} MP · Hồi ${skill.cooldown}s${skill.weapon ? ' · Cặp búa liềm · Bán kính 10m' : ''}${skill.shieldHp ? ` · ${skill.shieldHp} HP khiên · ${skill.duration}s` : ''}`;
  button.setAttribute('aria-label', `${button.title} · Phím ${skill.key}`);
}
$('viewport').appendChild(skillsBar);
paintHealthPotionIcons(skillsBar);
function positionMessageBanner() {
  if (activeScreen !== 'world') return;
  const viewport = $('viewport').getBoundingClientRect();
  const hero = document.querySelector('.hero-card').getBoundingClientRect();
  const map = document.querySelector('.map-card').getBoundingClientRect();
  const banner = $('message-banner');
  const left = hero.right - viewport.left + 10;
  const right = map.left - viewport.left - 10;
  banner.style.left = `${left}px`;
  banner.style.right = `${Math.max(0, viewport.width - right)}px`;
  banner.style.top = `${Math.max(hero.top, map.top) - viewport.top + 18}px`;
  banner.style.width = `${Math.max(0, right - left)}px`;
}
const bannerLayout = new ResizeObserver(() => requestAnimationFrame(positionMessageBanner));
for (const element of [$('viewport'), document.querySelector('.hero-card'), document.querySelector('.map-card')]) bannerLayout.observe(element);
window.addEventListener('resize', () => requestAnimationFrame(positionMessageBanner));

$('chat-drawer').appendChild(document.querySelector('.chat'));
$('utility-toggle').onclick = () => {
  const menu = $('utility-menu'); menu.hidden = !menu.hidden;
  $('utility-toggle').setAttribute('aria-expanded', String(!menu.hidden));
};
$('utility-chat').onclick = () => {
  $('chat-drawer').hidden = false; $('utility-menu').hidden = true;
  $('utility-toggle').setAttribute('aria-expanded', 'false'); $('chat-input').focus();
};
$('utility-teleport').onclick = () => {
  $('utility-menu').hidden = true;
  $('utility-toggle').setAttribute('aria-expanded', 'false');
  waypointPanel();
};
$('utility-world-tree').onclick = () => {
  $('utility-menu').hidden = true;
  $('utility-toggle').setAttribute('aria-expanded', 'false');
  worldTreePanel();
};
$('close-chat').onclick = () => { $('chat-drawer').hidden = true; $('chat-input').blur(); };
document.querySelectorAll('[data-utility]').forEach(button => button.onclick = () => {
  $('utility-menu').hidden = true; $('utility-toggle').setAttribute('aria-expanded', 'false');
  $(button.dataset.utility).click();
});

const primaryAttack = document.querySelector('[data-action="attack"]');
primaryAttack.innerHTML = '<kbd>SPACE / E</kbd><span class="action-icon">⚔</span><small>Tấn công</small>';
const ringPositions = [[1, 5], [2, 5], [1, 4], [2, 4], [3, 3], [4, 3], [1, 3], [2, 3], [3, 2], [4, 2], [1, 2], [2, 2], [3, 1], [4, 1], [1, 1], [2, 1]];
[...skillsBar.children].filter(b => b !== primaryAttack).forEach((b, i) => {
  if (!ringPositions[i]) return;
  const [row, col] = ringPositions[i]; b.style.gridRow = row; b.style.gridColumn = col;
});
const renderer = new Renderer($('game'), $('minimap'));
const network = new Network(game, (online, connection) => {
  const labels = { local: '● Chơi đơn · Lưu trên thiết bị', connecting: '◌ Đang kết nối', reconnecting: '◌ Mất mạng · Đang kết nối lại', 'signed-out': '○ Cần đăng nhập lại' };
  document.querySelector('.server').textContent = online ? `● ${connection.room?.mode === 'solo' ? 'Phòng đơn' : 'Phòng online'} · ${connection.account ? 'Đã đăng nhập' : 'Chơi khách'}` : labels[connection.phase];
  document.querySelector('[data-chat=local]').textContent = connection.managed ? 'Trò chuyện phòng' : 'Trò chuyện cục bộ';
  $('account-button').textContent = connection.account ? 'Tài khoản' : 'Đăng nhập';
  $('save-status').textContent = connection.persistence?.error ? 'Chưa lưu được lên DB · đang thử lại' : connection.account ? 'Nhân vật được lưu trên DB online' : connection.managed ? 'Chơi khách · chưa lưu lên DB' : 'Lưu trên trình duyệt';
  if (online) log(connection.account ? 'Đã kết nối thời gian thực. Nhân vật được tự lưu vào database online.' : 'Đã vào phòng thời gian thực ở chế độ khách. Đăng nhập để lưu nhân vật lên DB.');
});
const localAction = game.action.bind(game),
  localQuest = game.acceptQuest.bind(game),
  localSave = game.save.bind(game);
let nextAutoAttack = 0, heldAttack = false;
game.action = type => {
  if (isSideView(game.p)) {
    if (game.paused || (type === 'attack' && performance.now() < nextAutoAttack)) return;
    if (type === 'attack') nextAutoAttack = performance.now() + equippedWeapon(game.p).cooldown * 1000;
    if (network.managed && (game.colosseumSpar?.roman || game.p.duel)) return network.send(type);
    return localAction(type, {});
  }
  if (type === 'attack' && !game.paused && (game.nearestNPC() || game.nearestWaypoint()) && !game.combatTarget()) return game.interact();
  if (game.paused || (type === 'attack' && performance.now() < nextAutoAttack)) return;
  const skill = Object.hasOwn(SKILLS, type) ? SKILLS[type] : null;
  let target = game.combatTarget();
  const lockRange = skill ? Math.max(skill.radius || 0, type === 'flame' ? 230 : type === 'thunder' ? 240 : 260) : Math.max(equippedWeapon(game.p).range, 260);
  if (!target || Math.hypot(target.x - game.p.x, target.y - game.p.y) > lockRange) {
    const near = game.enemies.filter(e => !e.dead && e.hp > 0 && !(e.type === 'kassyBoss' && (game.p.kassyDefeated || game.p.level < 40 || game.p.y < 2680)) && Math.hypot(e.x - game.p.x, e.y - game.p.y) <= lockRange)
      .sort((a, b) => Math.hypot(a.x - game.p.x, a.y - game.p.y) - Math.hypot(b.x - game.p.x, b.y - game.p.y))[0];
    if (near) { game.selectTarget(near.id); target = near; }
  }
  if (skill && !skill.selfCast && type !== 'tramKich' && !target) return toast('Không có quái nào trong tầm.');
  const data = ((Object.hasOwn(SKILLS, type) && !SKILLS[type].selfCast && target) || (type === 'attack' && target)) ? { targetId: target.id } : {};
  if (type === 'attack') nextAutoAttack = performance.now() + equippedWeapon(game.p).cooldown * 1000;
  return network.managed ? network.send(type, data) : localAction(type, data);
};
game.acceptQuest = () => network.managed ? network.send('quest') : localQuest();
game.save = store => network.managed ? true : localSave(store);
let checkingSession = true;
network.connect().finally(() => { checkingSession = false; updateLobbySession(); });
function dbPickerHtml() {
  const db = network.config?.db;
  if (!network.managed || !db) return '';
  const localOn = db.mode === 'local', onlineOn = db.mode === 'online', canSwitch = !!db.canSwitch;
  const localAvail = db.modes?.local?.available !== false, onlineAvail = !!db.modes?.online?.available;
  return `<div class="db-picker"><div class="db-picker-label">Lưu trữ dữ liệu (Database)</div><div class="db-options"><button type="button" class="db-option ${localOn ? 'selected' : ''}" id="db-mode-local" ${(!canSwitch || !localAvail) ? 'disabled' : ''}>DB Local<small>${localAvail ? 'Lưu trên máy' : 'Không khả dụng'}</small></button><button type="button" class="db-option ${onlineOn ? 'selected' : ''}" id="db-mode-online" ${!canSwitch ? 'disabled' : ''}>DB Online<small>${onlineAvail ? 'PostgreSQL' : 'Chưa cấu hình .env'}</small></button></div></div>`;
}
function bindDbPicker(onSwitched) {
  const db = network.config?.db;
  if (!db?.canSwitch) return;
  const pick = async target => {
    if (target === 'online' && !db.modes?.online?.available) {
      if ($('auth-message')) $('auth-message').textContent = 'Chưa cấu hình DATABASE_URL trong file .env để dùng DB Online. Hãy dùng DB Local hoặc thêm DATABASE_URL vào .env.';
      return;
    }
    if (db.mode === target) return;
    if ($('auth-message')) $('auth-message').textContent = `Đang chuyển sang ${target === 'local' ? 'DB Local' : 'DB Online'}…`;
    try {
      await network.selectDb(target);
      toast(`Đã chuyển sang ${target === 'local' ? 'DB Local' : 'DB Online'}.`);
      onSwitched();
    } catch (error) {
      if ($('auth-message')) $('auth-message').textContent = error.message;
    }
  };
  if ($('db-mode-local')) $('db-mode-local').onclick = () => pick('local');
  if ($('db-mode-online')) $('db-mode-online').onclick = () => pick('online');
}
function accountPanel(mode = 'login') {
  if (network.account) {
    open(`<div class="eyebrow">TÀI KHOẢN ONLINE</div><h2>Hiệp sĩ của bạn</h2><p id="account-name"></p>${dbPickerHtml()}<p>Nhân vật được lưu trên database. Đăng nhập cùng tài khoản để tiếp tục; mỗi tài khoản điều khiển một nhân vật tại một thời điểm.</p><p id="account-save"></p><div class="auth-actions"><button class="primary" id="open-room">Xem phòng online</button><button class="primary" id="logout-account">Lưu và đăng xuất</button></div><details class="password-settings"><summary>Đổi mật khẩu</summary><form id="password-form"><label for="current-password">Mật khẩu hiện tại</label><input id="current-password" type="password" autocomplete="current-password" minlength="10" maxlength="128" required><label for="new-password">Mật khẩu mới</label><input id="new-password" type="password" autocomplete="new-password" minlength="10" maxlength="128" required><label for="confirm-password">Nhập lại mật khẩu mới</label><input id="confirm-password" type="password" autocomplete="new-password" minlength="10" maxlength="128" required><button class="primary" id="change-password">Lưu mật khẩu mới</button><p id="password-message" role="status"></p></form></details><p id="auth-message" role="status"></p>`);
    $('account-name').textContent = `Tài khoản: ${network.account.username}`;
    bindDbPicker(() => accountPanel('login'));
    $('account-save').textContent = network.persistence?.error ? 'Chưa lưu được dữ liệu — máy chủ đang thử lại.' : network.persistence?.savedAt ? `Lưu gần nhất: ${new Date(network.persistence.savedAt).toLocaleTimeString('vi-VN')}` : 'Tự lưu mỗi 5 giây và sau thao tác trong game.';
    $('open-room').onclick = roomPanel;
    $('password-form').onsubmit = async event => {
      event.preventDefault();
      if ($('new-password').value !== $('confirm-password').value) { $('password-message').textContent = 'Mật khẩu nhập lại chưa khớp.'; return; }
      const form = $('password-form'), message = $('password-message'), submit = $('change-password');
      submit.disabled = true; message.textContent = 'Đang đổi mật khẩu…';
      try {
        await network.http('auth/password', { currentPassword: $('current-password').value, newPassword: $('new-password').value });
        form.reset(); message.textContent = 'Đã đổi mật khẩu. Lần đăng nhập sau hãy dùng mật khẩu mới.';
      } catch (error) { message.textContent = error.message; }
      finally { submit.disabled = false; }
    };
    $('logout-account').onclick = async () => {
      $('logout-account').disabled = true;
      try { await network.logout(); close(); toast('Đã lưu và đăng xuất. Bạn đang ở chế độ khách.'); }
      catch (error) { if ($('auth-message')) { $('auth-message').textContent = error.message; $('logout-account').disabled = false; } }
    };
    return;
  }
  const register = mode === 'register', ready = network.config?.persistent;
  open(`<div class="auth-scene"><section class="auth-legend"><div class="game-crest" aria-label="Biểu tượng Aetheria"><img src="assets/aetheria-crest.svg" alt="Huy hiệu hiệp sĩ Aetheria"></div><div class="auth-wordmark">AETHERIA</div><div class="auth-subtitle">KỶ NGUYÊN HIỆP SĨ</div><div class="legend-caption"><span>THUNG LŨNG ĐANG CHỜ BẠN</span><h2>Mỗi huyền thoại<br>bắt đầu từ một bước chân.</h2></div></section><section class="auth-card"><div class="eyebrow">AETHERIA · TÀI KHOẢN ONLINE</div><h2>${register ? 'Tạo hiệp sĩ mới' : 'Đăng nhập vào thế giới'}</h2>${dbPickerHtml()}<div class="auth-tabs"><button id="auth-login" class="${register ? '' : 'selected'}">Đăng nhập</button><button id="auth-register" class="${register ? 'selected' : ''}">Tạo tài khoản</button></div><p>${register ? 'Tài khoản mới bắt đầu với nhân vật mới. Nhân vật chơi khách không chuyển sang tài khoản.' : 'Tiếp tục hành trình với nhân vật và hành trang đã lưu của bạn.'}</p><form id="auth-form"><label for="auth-user">Tên tài khoản</label><input id="auth-user" name="username" autocomplete="username" placeholder="3–24 chữ, số hoặc dấu gạch dưới" pattern="[A-Za-z0-9_]{3,24}" minlength="3" maxlength="24" required autocapitalize="none" spellcheck="false"><label for="auth-password">Mật khẩu (ít nhất 10 ký tự)</label><input id="auth-password" name="password" type="password" autocomplete="${register ? 'new-password' : 'current-password'}" minlength="10" maxlength="128" required>${register ? '<label for="auth-confirm">Nhập lại mật khẩu</label><input id="auth-confirm" type="password" autocomplete="new-password" minlength="10" maxlength="128" required>' : ''}<button class="primary auth-submit" type="submit" ${ready ? '' : 'disabled'}>${register ? 'Tạo tài khoản và vào game' : 'Đăng nhập và vào game'}</button><p id="auth-message" role="status"></p></form><button class="text-button" id="play-guest">${network.managed ? 'Tiếp tục chơi khách (không lưu DB)' : 'Tiếp tục chơi đơn'}</button></section></div>`);
  modal.classList.add('auth-modal');
  bindDbPicker(() => accountPanel(mode));
  $('auth-login').onclick = () => accountPanel('login'); $('auth-register').onclick = () => accountPanel('register');
  $('play-guest').onclick = () => { close(); chooseRoom(); };
  if (!ready) $('auth-message').textContent = network.managed ? 'Đăng nhập tạm thời chưa khả dụng. Bạn vẫn có thể khám phá bằng chế độ khách.' : 'Bạn đang chơi đơn. Kết nối máy chủ game để sử dụng tài khoản online.';
  $('auth-form').onsubmit = async event => {
    event.preventDefault();
    if (!ready) return;
    if (register && $('auth-password').value !== $('auth-confirm').value) { $('auth-message').textContent = 'Mật khẩu nhập lại chưa khớp.'; return; }
    const button = $('auth-form').querySelector('button'); button.disabled = true;
    $('auth-message').textContent = 'Đang kết nối tài khoản…';
    try {
      await network.authenticate(register ? 'register' : 'login', $('auth-user').value.trim(), $('auth-password').value);
      close(); chooseRoom(); toast(register ? 'Đã tạo tài khoản. Nhân vật sẽ được lưu online.' : 'Đã tải nhân vật từ database online.');
    } catch (error) {
      if ($('auth-message')) { $('auth-password').value = ''; $('auth-message').textContent = error.message; button.disabled = false; }
    }
  };
}
function updateRoomPanel() {
  if (!$('room-players')) return;
  $('room-state').textContent = network.online ? `Đã kết nối thời gian thực · ${network.room?.mode === 'solo' ? 'Phòng đơn' : 'Phòng online'} · ${network.room?.online || 1}/${network.room?.capacity || 20} người trong phòng` : network.managed ? 'Đang kết nối lại với máy chủ…' : 'Chưa kết nối máy chủ online.';
  const list = $('room-players'); list.replaceChildren();
  if (network.online) for (const p of [{ ...game.p, self: true }, ...(game.others || [])]) {
    const row = document.createElement('li'); row.textContent = `${p.self ? '● Bạn: ' : ''}${p.name} · Cấp ${p.level}`; list.append(row);
  }
}
function chooseRoom() {
  open(`<div class="eyebrow">CHỌN CHẾ ĐỘ CHƠI</div><h2>Hành trình của bạn</h2><div class="room-mode-grid"><button class="room-mode-card" data-room-mode="solo"><span>⌂</span><strong>Phòng đơn</strong><small>Khám phá và làm nhiệm vụ một mình. Quái và boss riêng.</small></button><button class="room-mode-card" data-room-mode="online" ${!network.managed ? 'disabled' : ''}><span>⚔</span><strong>Phòng online</strong><small>Gặp người chơi khác, phối hợp đánh boss và cùng nhận thưởng khi ở gần.</small></button></div><p>Nhân vật, hành trang và tiến độ nhiệm vụ được giữ khi đổi phòng.</p><p id="mode-message" role="status">${!network.managed ? 'Chế độ online cần máy chủ game đang chạy.' : ''}</p>`);
  content.querySelectorAll('[data-room-mode]').forEach(button => button.onclick = async () => {
    const buttons = [...content.querySelectorAll('[data-room-mode]')]; buttons.forEach(b => b.disabled = true);
    $('mode-message').textContent = 'Đang vào phòng…';
    try { await network.changeRoom(button.dataset.roomMode); close(); showScreen('world'); sync(); }
    catch (error) { $('mode-message').textContent = error.message; buttons.forEach(b => b.disabled = b.dataset.roomMode === 'online' && !network.managed); }
  });
}
function roomPanel() {
  const internet = !!network.config?.publicUrl;
  open(`<div class="eyebrow">CHƠI CÙNG BẠN BÈ</div><h2>${network.room?.mode === 'solo' ? 'Phòng đơn' : 'Phòng online'} · ${internet ? 'Internet' : 'Wi-Fi/LAN'}</h2><button class="primary" id="change-room-mode">Đổi phòng đơn / online</button><p id="room-state" role="status"></p><p>${network.room?.mode === 'solo' ? 'Bạn đang ở phòng riêng. Đổi sang phòng online để gặp người chơi khác và cùng đánh boss.' : internet ? 'Mọi người có thể dùng các mạng khác nhau; chỉ cần Internet và cùng địa chỉ bên dưới.' : 'Mọi người dùng cùng Wi-Fi/LAN và mở cùng địa chỉ bên dưới.'} Mỗi người đăng ký một tài khoản riêng để lưu nhân vật.</p><label for="room-link">Link vào phòng</label><select id="room-link" aria-label="Địa chỉ phòng online"></select><div class="auth-actions"><button class="primary" id="copy-room">Sao chép link</button><button class="primary" id="room-account">${network.account ? 'Quản lý tài khoản' : 'Đăng nhập / Tạo tài khoản'}</button></div><p id="room-message" role="status"></p><ul class="room-players" id="room-players"></ul>${internet ? '<p><a class="primary" href="/download/client.zip" download>Tải bản chơi online · Windows / Ubuntu</a></p><p>Bản tải về dùng cùng server này. Không cần cài database hoặc mở cổng router.</p>' : '<p>Máy chủ phải tiếp tục chạy. Nếu máy khác không mở được link, kiểm tra cùng mạng, tường lửa và chế độ cách ly thiết bị Wi-Fi.</p>'}`);
  $('change-room-mode').onclick = chooseRoom;
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const links = network.managed ? [...new Set([...(internet ? [network.config.publicUrl] : local ? [] : [location.origin]), ...(network.config?.lanUrls || [])])] : [];
  for (const link of links) { const option = document.createElement('option'); option.value = link; option.textContent = link; $('room-link').append(option); }
  if (!links.length) { $('copy-room').disabled = true; $('room-message').textContent = 'Trên máy chủ, chạy run-lan.sh (Ubuntu) hoặc run-lan.bat (Windows) để xem địa chỉ LAN.'; }
  $('copy-room').onclick = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw Error();
      await navigator.clipboard.writeText($('room-link').value); $('room-message').textContent = internet ? 'Đã sao chép. Bạn bè ở mạng khác có thể mở link này.' : 'Đã sao chép. Gửi link này cho bạn bè cùng mạng.';
    } catch { $('room-message').textContent = `Sao chép địa chỉ này: ${$('room-link').value}`; }
  };
  $('room-account').onclick = () => accountPanel(); updateRoomPanel();
}
$('room-button').onclick = roomPanel;
$('mount-button').onclick = () => { if (network.managed) network.send('mount'); else { game.toggleMount(); game.save(storage); } sync(); };
$('unlock-target').onclick = () => { game.selectTarget(null); sync(); };
$('account-button').onclick = accountPanel;
async function friendsPanel() {
  if (!network.account) {
    open(`<div class="eyebrow">CỘNG ĐỒNG · BẠN BÈ</div><h2>Danh sách bạn bè</h2><p>Đăng nhập tài khoản online để kết bạn, xem trạng thái trực tuyến và gửi lời mời kết bạn.</p><button class="primary" id="friends-login">Đăng nhập ngay</button>`);
    $('friends-login').onclick = accountPanel;
    return;
  }
  open(`<div class="eyebrow">CỘNG ĐỒNG · BẠN BÈ</div><h2>Danh sách bạn bè</h2><form id="friend-form" class="auth-actions" style="margin-bottom:12px"><input id="friend-user" placeholder="Tên tài khoản muốn kết bạn" pattern="[A-Za-z0-9_]{3,24}" minlength="3" maxlength="24" required><button class="primary" type="submit">Gửi lời mời</button></form><p id="friend-msg" role="status"></p><div id="friend-lists"><p>Đang tải danh sách…</p></div>`);
  const load = async () => {
    try {
      const data = await network.http('friends');
      const row = (f, btns) => `<div class="item" style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span>${f.online ? '●' : '○'} <b class="friend-name"></b></span><span style="display:flex;gap:6px">${btns}</span></div>`;
      const parts = [];
      if (data.incoming.length) parts.push(`<h3>Lời mời đến (${data.incoming.length})</h3>` + data.incoming.map(f => row(f, `<button class="primary" data-accept="${f.id}">Chấp nhận</button><button data-decline="${f.id}">Từ chối</button>`)).join(''));
      parts.push(`<h3>Bạn bè (${data.friends.length})</h3>` + (data.friends.length ? data.friends.map(f => row(f, `<button data-remove="${f.id}">Xóa</button>`)).join('') : '<p>Chưa có bạn bè nào.</p>'));
      if (data.outgoing.length) parts.push(`<h3>Đã gửi lời mời (${data.outgoing.length})</h3>` + data.outgoing.map(f => row(f, `<button data-remove="${f.id}">Hủy</button>`)).join(''));
      $('friend-lists').innerHTML = parts.join('');
      const names = [...data.incoming, ...data.friends, ...data.outgoing];
      $('friend-lists').querySelectorAll('.friend-name').forEach((el, i) => { el.textContent = names[i].username; });
      $('friend-lists').querySelectorAll('[data-accept]').forEach(b => b.onclick = async () => { await network.http('friends/respond', { id: b.dataset.accept, accept: true }); load(); });
      $('friend-lists').querySelectorAll('[data-decline]').forEach(b => b.onclick = async () => { await network.http('friends/respond', { id: b.dataset.decline, accept: false }); load(); });
      $('friend-lists').querySelectorAll('[data-remove]').forEach(b => b.onclick = async () => { await network.http('friends/remove', { id: b.dataset.remove }); load(); });
    } catch (e) {
      $('friend-lists').innerHTML = '';
      $('friend-msg').textContent = e.message;
    }
  };
  $('friend-form').onsubmit = async e => {
    e.preventDefault();
    $('friend-msg').textContent = '';
    try {
      const res = await network.http('friends/request', { username: $('friend-user').value.trim() });
      $('friend-user').value = '';
      $('friend-msg').textContent = res.status === 'accepted' ? `Đã trở thành bạn bè với ${res.username}.` : `Đã gửi lời mời tới ${res.username}.`;
      load();
    } catch (err) { $('friend-msg').textContent = err.message; }
  };
  load();
}
$('friends-button').onclick = friendsPanel;
function open(html) {
  if (renderingShop) { content = $('shop-content'); content.innerHTML = html; return; }
  if (embeddedProfile) { embeddedProfile = false; content = $('profile-content'); content.innerHTML = html; return; }
  resetStick();
  content = modalContent;
  if (modal.open && modal.classList.contains('npc-drawer') !== npcDrawer) modal.close();
  modal.classList.remove('arsenal-modal', 'auth-modal', 'npc-drawer');
  modal.classList.toggle('npc-drawer', npcDrawer);
  heldAttack = false;
  game.paused = true;
  game.keys.clear(); game.analog = null;
  content.innerHTML = html;
  if (!modal.open) { if (npcDrawer) modal.show(); else modal.showModal(); }
}
function close() {
  modal.close();
  if (activeScreen === 'shop') showScreen('world');
  game.paused = activeScreen !== 'world';
  game.keys.clear();
  game.save(storage);
  sync();
  if (activeScreen === 'status') panel(profileTab);
}
$('close-modal').onclick = close;
modal.addEventListener('cancel', e => {
  e.preventDefault();
  close();
});
modal.addEventListener('click', e => {
  if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  }
});
const goldLabel = () => game.devCheats ? '∞' : String(game.p.gold);
async function toggleDevCheats() {
  if (network.managed) {
    if (!network.config?.devCheats) return toast('Máy chủ này không bật chế độ phát triển.');
    await network.send('dev-cheats');
  } else {
    const local = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    if (!local) return toast('Phím tắt này chỉ dùng trong bản phát triển.');
    game.setDevCheats(!game.devCheats);
  }
  sync();
  if (modal.open && content.querySelector('.weapon-grid')) {
    if (content.querySelector('#rest')) npcPanel('merchant'); else panel('inventory');
  }
}
window.addEventListener('keydown', event => {
  if (!event.ctrlKey || !event.shiftKey || event.altKey || event.metaKey || event.code !== 'KeyC') return;
  if (event.target.matches('input,textarea,[contenteditable="true"]')) return;
  event.preventDefault(); event.stopImmediatePropagation();
  if (!event.repeat) toggleDevCheats();
}, true);
function weaponCard(id, shop = false) {
  const w = WEAPONS[id], owned = ownedWeapons(game.p).includes(id), equipped = weaponId(game.p) === id;
  const button = equipped ? '<button class="primary" disabled>Đang trang bị</button>' : owned ? `<button class="primary" data-weapon-equip="${id}">Trang bị</button>` : shop ? `<button class="primary" data-weapon-buy="${id}" ${!game.canSpendGold(w.price) ? 'disabled' : ''}>Mua · ${w.price} vàng</button>` : `<button class="primary" data-weapon-find="${id}">Mua ở Orin · ${w.price} vàng</button>`;
  return `<article class="item weapon-item ${equipped ? 'equipped' : ''}"><canvas class="weapon-art" data-weapon-art="${id}" width="100" height="82" aria-label="${w.name}"></canvas><div class="weapon-category">${equipped ? 'ĐANG CẦM' : owned ? 'ĐÃ SỞ HỮU' : 'CHƯA SỞ HỮU'}</div><h3>${w.name}</h3><div class="weapon-numbers">${w.damage}+${w.scaling}/cấp sát thương · ${w.cooldown}s/đòn · Tầm ${w.range}</div><p>${w.strength}</p>${button}</article>`;
}
function bindWeapons(refresh) {
  modal.classList.add('arsenal-modal');
  content.querySelectorAll('[data-weapon-art]').forEach(canvas => {
    const c = canvas.getContext('2d'); c.imageSmoothingEnabled = false;
    const weaponKey = canvas.dataset.weaponArt;
    if (weaponKey === 'ak') {
      loadAkSprite()?.then(() => {
        if (canvas.isConnected) drawWeapon(c, 'ak', 32, 50, 1.3);
      });
    } else if (weaponKey === 'ironSword') {
      loadIronSwordSprite()?.then(() => {
        if (canvas.isConnected) {
          c.clearRect(0, 0, canvas.width, canvas.height);
          drawWeapon(c, 'ironSword', 26, 58);
        }
      });
    } else {
      drawWeapon(c, weaponKey, 26, 58);
    }
  });
  content.querySelectorAll('[data-weapon-equip],[data-weapon-buy]').forEach(button => button.onclick = async () => {
    button.disabled = true;
    const buy = !!button.dataset.weaponBuy, id = button.dataset.weaponBuy || button.dataset.weaponEquip;
    if (network.managed) await network.send(buy ? 'buy-weapon' : 'equip-weapon', { weapon: id });
    else { if (buy) game.buyWeapon(id); else game.equipWeapon(id); game.save(storage); }
    refresh(); sync();
  });
  content.querySelectorAll('[data-weapon-find]').forEach(button => button.onclick = () => {
    const vendor = NPCS.find(npc => npc.id === 'merchant');
    navigate(vendor.x, vendor.y, 'Đến gặp Orin để mua vũ khí.');
  });
}
function petSection(shop = false) {
  const ids = shop ? Object.keys(PETS) : (game.p.pets || []);
  return `<section class="pet-section"><div class="eyebrow">THÚ CƯNG · 1 Ô TRANG BỊ</div><h2>${shop ? 'Bạn đồng hành của An' : 'Kho thú cưng'}</h2><p>Mua một lần, sở hữu lâu dài. Chọn một thú đi theo; dùng cùng được với Bình và Linh. Đổi thú có 4 giây chờ hỗ trợ.</p>${!ids.length ? '<p>Bạn chưa có thú cưng. Đến gặp An ở góc đông nam làng để mua.</p>' : ''}<div class="items pet-grid">${ids.map(id => {
    const spec = PETS[id], owned = game.p.pets.includes(id), equipped = game.p.pet === id;
    return `<div class="item pet-item ${equipped ? 'equipped' : ''}"><canvas class="pet-art" data-pet-art="${id}" width="96" height="72" aria-label="${spec.name}"></canvas><small>${spec.role}</small><h3>${spec.name}</h3><p>${spec.description}</p><p>${owned ? 'Đã sở hữu' : `${spec.price} vàng`}</p>${shop ? `<button class="primary" data-pet-buy="${id}" ${owned || !game.canSpendGold(spec.price) ? 'disabled' : ''}>${owned ? 'Đã sở hữu' : `Mua · ${spec.price} vàng`}</button>` : `<button class="primary" data-pet-equip="${id}" ${equipped ? 'disabled' : ''}>${equipped ? 'Đang đồng hành' : 'Trang bị'}</button>`}</div>`;
  }).join('')}</div>${!shop && game.p.pet ? '<button class="primary" id="unequip-pet">Cất thú cưng vào kho</button>' : ''}${!shop ? '<button class="text-button" id="find-pet-shop">Đến cửa hàng thú cưng của An</button>' : ''}</section>`;
}
function bindPets(refresh) {
  content.querySelectorAll('[data-pet-art]').forEach(canvas => {
    const c = canvas.getContext('2d'); c.imageSmoothingEnabled = false;
    drawPet(c, { kind: canvas.dataset.petArt, x: 42, y: 58, facing: 1 }, 0, (x, y, w, h, color) => { c.fillStyle = color; c.fillRect(Math.round(x), Math.round(y), w, h); });
  });
  const act = async (action, id) => {
    if (network.managed) await network.send(action, { pet: id });
    else { if (action === 'buy-pet') game.buyPet(id); else game.equipPet(id); game.save(storage); }
    refresh(); sync();
  };
  content.querySelectorAll('[data-pet-buy]').forEach(button => button.onclick = () => act('buy-pet', button.dataset.petBuy));
  content.querySelectorAll('[data-pet-equip]').forEach(button => button.onclick = () => act('equip-pet', button.dataset.petEquip));
  if ($('unequip-pet')) $('unequip-pet').onclick = () => act('equip-pet', null);
  if ($('find-pet-shop')) $('find-pet-shop').onclick = () => navigate(680, 740, 'Đến gặp An để mua thú cưng.');
}

function shopPage(id) {
  if (!Object.hasOwn(SHOP_NPCS, id)) return;
  if (modal.open) modal.close();
  activeShopId = id; showScreen('shop');
  $('shop-page-name').textContent = `Cửa hàng của ${SHOP_NPCS[id].name}`;
  renderingShop = true;
  try { renderNpcPanel(id); } finally { renderingShop = false; }
}
$('leave-shop').onclick = () => showScreen('world');
function decorateNpcDrawer(id) {
  if (renderingShop) return;
  const npcObj = NPCS.find(n => n.id === id);
  const stage = document.createElement('div');
  stage.className = 'npc-stage';
  const body = document.createElement('div');
  body.className = 'npc-body';
  while (content.firstChild) body.append(content.firstChild);
  const bust = document.createElement('div');
  bust.className = `npc-bust ${id === 'demon_queen' ? 'cutout' : 'framed'}`;
  bust.innerHTML = npcPortraitHtml(id);
  if (id === 'weapondealer' || id === 'merchant') {
    const portrait = document.createElement('canvas');
    portrait.width = 100;
    portrait.height = 100;
    portrait.setAttribute('aria-label', npcObj.name);
    bust.append(portrait);
    const loadSprite = id === 'merchant' ? loadMerchantSprite : loadWeaponDealer;
    const drawSprite = id === 'merchant' ? drawMerchant : drawWeaponDealer;
    loadSprite()?.then(() => {
      if (portrait.isConnected) drawSprite(portrait.getContext('2d'), 50, 92);
    });
  }
  const plate = document.createElement('div');
  plate.className = 'npc-nameplate';
  plate.textContent = npcObj?.name || id;
  body.prepend(plate);
  stage.append(body, bust);
  content.append(stage);
}
function worldTreePanel() {
  game.target = null;
  const p = game.p;
  const currentHome = p.scene === 'home' ? (p.homeId || 'player') : null;
  const nodes = [
    // Thế Giới Thường & Quỷ Giới (hàng trên)
    { id: 'hell_side', wp: 'side_hell', label: 'Quỷ Giới', sub: 'Nữ Quỷ 2 & 3', x: 115, y: 58, w: 120 },
    { id: 'roof', wp: 'side_roof', label: 'Sân Thượng', sub: 'Sứ Giả Quỷ Giới', x: 265, y: 58, w: 125 },
    { id: 'hall', wp: 'side_hall', label: 'Hành Lang', sub: 'Chung cư', x: 415, y: 58, w: 118 },
    { id: 'modern', wp: 'side_modern', label: 'Căn Hộ 1202', sub: 'Nhà của bạn', x: 575, y: 58, w: 125 },

    { id: 'street_west', wp: 'side_street_west', label: 'Khu Phố Tây', sub: 'Cammy · Chun-Li · Mai', x: 255, y: 152, w: 140 },
    { id: 'street', wp: 'side_street', label: 'Khu Phố', sub: 'Perona · Gojo · Vũ khí', x: 415, y: 152, w: 126 },
    { id: 'jjk_side', wp: 'side_jjk', label: 'Lĩnh Vực JJK', sub: 'Sukuna · Mahoraga', x: 745, y: 58, w: 132 },
    { id: 'street_bar', wp: 'side_street_bar', label: 'Khu Phố Đêm', sub: 'Cửa Quán Bar', x: 575, y: 152, w: 126 },
    { id: 'bar_side', wp: 'side_bar', label: 'Quán Bar', sub: 'Bên trong Bar', x: 725, y: 152, w: 116 },

    // Thế Giới Aetheria (hàng dưới)
    { id: 'mainhouse_inside', wp: 'side_mainhouse_inside', label: 'Trong Nhà Gỗ', sub: 'Tủ đồ', x: 95, y: 268, w: 120 },
    { id: 'backforrest', wp: 'side_backforrest', label: 'Rừng Sau Nhà', sub: 'Cửa hang · Suối rừng', x: 95, y: 356, w: 128 },
    { id: 'backforrest_west', wp: 'side_backforrest_west', label: 'Đền Rồng Tây', sub: 'Boss Hỏa Long Vorgath', x: 95, y: 432, w: 136 },
    { id: 'cave_side', wp: 'side_cave', label: 'Hang Động', sub: 'Elda · Delva · Misery', x: 235, y: 356, w: 132 },
    { id: 'mainhouse', wp: 'side_mainhouse', label: 'Nhà Rừng', sub: 'Perona', x: 235, y: 268, w: 116 },
    { id: 'village_side', wp: 'side_village', label: 'Làng Ánh Dương', sub: 'Elara · Lính canh', x: 375, y: 268, w: 126 },
    { id: 'forrest_side', wp: 'side_forrest', label: 'Khu Rừng Sói', sub: 'Sói · Boudica', x: 515, y: 268, w: 120 },
    { id: 'city_side', wp: 'side_city', label: 'TP Trung Cổ', sub: '2B · A2 · Thợ rèn', x: 655, y: 268, w: 126 },
    { id: 'city_east', wp: 'side_city_east', label: 'Khu Phố Đông', sub: 'Thánh Nữ · Đấu Trường', x: 795, y: 268, w: 128 },
    { id: 'japan_side', wp: 'side_japan', label: 'Hoa Anh Đào', sub: 'Đền Thần Nhật Bản', x: 935, y: 268, w: 128 },
    { id: 'ninja_village', wp: 'side_ninja_village', label: 'Làng Ninja', sub: 'Asagi · Asuka · Sakura', x: 1085, y: 268, w: 132 },

    { id: 'prison_side', wp: 'side_prison', label: 'Nhà Tù', sub: 'Quản Ngục Sadi', x: 655, y: 356, w: 126 },
    { id: 'sewer_side', wp: 'side_sewer', label: 'Cống Ngầm', sub: 'Cá Sấu Cống Ngầm', x: 515, y: 356, w: 126 },
    { id: 'colosseum_side', wp: 'side_colosseum', label: 'Đấu Trường', sub: 'PvP & Đấu tập', x: 795, y: 356, w: 128 },
    { id: 'jungle_side', wp: 'side_jungle', label: 'Rừng Nhiệt Đới', sub: 'Cầu treo · Cổ tích', x: 635, y: 356, w: 0 }
  ];
  // Place Rừng Nhiệt Đới to the right-bottom or left of Đấu Trường cleanly
  const jungleNode = nodes[nodes.length - 1];
  jungleNode.x = 935;
  jungleNode.y = 356;
  jungleNode.w = 128;

  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
  const edges = [
    ['hell_side', 'roof', true],
    ['roof', 'hall', false],
    ['hall', 'modern', false],
    ['hall', 'street', false],
    ['street_west', 'street', false],
    ['street', 'jjk_side', true],
    ['street', 'street_bar', false],
    ['street_bar', 'bar_side', false],
    ['street', 'mainhouse', true],
    ['mainhouse_inside', 'mainhouse', false],
    ['backforrest', 'mainhouse', false],
  ['backforrest_west', 'backforrest', false],
  ['backforrest', 'cave_side', true],
    ['mainhouse', 'village_side', false],
    ['village_side', 'forrest_side', false],
    ['forrest_side', 'city_side', false],
    ['city_side', 'city_east', false],
    ['city_east', 'japan_side', false],
    ['japan_side', 'ninja_village', false],
    ['city_side', 'prison_side', false],
    ['prison_side', 'sewer_side', false],
    ['city_east', 'colosseum_side', false],
    ['colosseum_side', 'jungle_side', false]
  ];

  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const currentNode = nodes.find(n => n.id === currentHome);
  const locationText = currentNode
    ? `Vị trí hiện tại của <b>${esc(p.name)}</b>: <b>${currentNode.label}</b> (${currentNode.sub})`
    : `Vị trí hiện tại của <b>${esc(p.name)}</b>: <b>${esc(mapAt(p).name)}</b> (bản đồ ngoài trời)`;

  const edgeSvg = edges.map(([aId, bId, portal]) => {
    const a = byId[aId], b = byId[bId];
    return `<line class="${portal ? 'wt-edge-portal' : 'wt-edge'}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" />`;
  }).join('');

  const nodeSvg = nodes.map(n => {
    const isHere = n.id === currentHome;
    const h = 44;
    return `<g class="wt-node${isHere ? ' current' : ''}" data-wt-wp="${n.wp}">
      <rect x="${n.x - n.w / 2}" y="${n.y - h / 2}" width="${n.w}" height="${h}" />
      <text class="wt-title" x="${n.x}" y="${n.y - 3}">${n.label}</text>
      <text x="${n.x}" y="${n.y + 12}" style="font-size:9.5px;fill:#a7c0cc">${n.sub}</text>
      ${isHere ? `<text class="wt-here" x="${n.x}" y="${n.y - 28}">📍 Bạn đang ở đây</text>` : ''}
    </g>`;
  }).join('');

  open(`<div class="eyebrow">BẢN ĐỒ NHÁNH SIDE-VIEW</div><h2>🌳 Cây Thế Giới Aetheria</h2><p>${locationText}</p><div class="world-tree-scroll"><svg class="world-tree-svg" viewBox="0 0 1170 472" aria-label="Cây thế giới side-view">${edgeSvg}${nodeSvg}</svg></div><p style="font-size:12px;opacity:.85">Đường liền: đi bộ/thang máy qua lại · Đường nét đứt: cổng dịch chuyển NPC · Bấm trực tiếp vào một vùng để dịch chuyển.</p>`);

  for (const el of content.querySelectorAll('[data-wt-wp]')) {
    el.onclick = async () => {
      if (game.p.duel) return toast('Không thể dịch chuyển khi đang trong trận đấu.');
      const wpId = el.dataset.wtWp;
      try {
        if (network.managed) await network.rpc('action', { action: 'teleport', waypointId: wpId });
        else game.teleportTo(wpId);
        close();
        sync();
      } catch (err) {
        toast(err.message);
      }
    };
  }
}
function waypointPanel() {
  game.target = null;
  const canTravel = !game.p.duel;
  const hint = canTravel
    ? 'Chọn bất kỳ điểm nào để dịch chuyển ngay.'
    : 'Không thể dịch chuyển khi đang trong trận đấu.';
  const allPoints = [...SIDE_WAYPOINTS, ...WAYPOINTS];
  open(`<div class="eyebrow">DỊCH CHUYỂN NHANH</div><h2>Mạng lưới Dịch chuyển Aetheria</h2><p>${hint}</p><p id="waypoint-status" role="status" hidden></p><div class="items">${allPoints.map(w =>
    `<div class="item"><b>${w.name}</b><button class="primary" data-wp="${w.id}" ${canTravel ? '' : 'disabled'}>Dịch chuyển</button></div>`
  ).join('')}</div>`);
  const buttons = [...content.querySelectorAll('[data-wp]:enabled')];
  const status = $('waypoint-status');
  for (const button of buttons) button.onclick = async () => {
    for (const choice of buttons) choice.disabled = true;
    status.hidden = false;
    status.textContent = 'Đang dịch chuyển…';
    try {
      if (network.managed) {
        await network.rpc('action', { action: 'teleport', waypointId: button.dataset.wp });
      } else if (!game.teleportTo(button.dataset.wp)) {
        throw Error('Không thể dịch chuyển đến điểm này.');
      }
      if (status.isConnected && modal.open) close();
    } catch (error) {
      status.textContent = error.message;
      for (const choice of buttons) choice.disabled = false;
    }
  };
}
function wardrobePanel() {
  const p = game.p;
  const selected = p.equippedGear.skin;
  const choices = [[null, 'Mặc định'], ...Object.entries(WARDROBE_SKINS), ['ninja_skin', GEAR.ninja_skin.name]];
  const skinSkill = skinId => Object.values(SKILLS).find(s => s.skin === skinId);
  open(`<h2>Tủ đồ · Chọn trang phục</h2><p>Mỗi trang phục mở khóa thêm 1 kỹ năng riêng.</p><div class="wardrobe-grid">${choices.map(([id, name], index) => {
    const sk = id ? skinSkill(id) : null;
    const skillText = sk ? `${sk.icon} ${sk.name} (${sk.key})` : 'Không có skill riêng';
    return `
    <button class="wardrobe-choice" data-skin-choice="${index}" aria-pressed="${id === selected}" type="button">
      <canvas width="76" height="94" aria-hidden="true"></canvas>
      <span>${name}</span>
      <small>${skillText}</small>
      <small>${id === selected ? 'Đang mặc' : 'Mặc trang phục'}</small>
    </button>`;
  }).join('')}</div><p id="wardrobe-status" role="status" hidden></p>`);
  const status = $('wardrobe-status');
  const buttons = [...content.querySelectorAll('[data-skin-choice]')];
  for (const [index, button] of buttons.entries()) {
    const [skin] = choices[index];
    const preview = button.querySelector('canvas');
    const drawPreview = () => {
      if (preview.isConnected) renderer.drawHudPortrait(preview, { ...p, equippedGear: { ...p.equippedGear, skin } });
    };
    drawPreview();
    const image = wardrobeSkinImage(skin);
    if (image && !image.naturalWidth) image.decode().then(drawPreview, () => {});
    button.onclick = async () => {
      if (game.p.equippedGear.skin === skin) return;
      for (const choice of buttons) choice.disabled = true;
      try {
        if (network.managed) {
          await network.rpc('action', { action: 'change-skin', skin });
        } else {
          if (!game.changeSkin(skin)) throw Error('Hãy đến gần tủ đồ để đổi trang phục.');
          game.save(storage);
        }
        if (status.isConnected && modal.open) {
          wardrobePanel();
          const active = content.querySelector('[aria-pressed="true"]');
          active?.focus();
        }
        sync();
      } catch (error) {
        status.hidden = false;
        status.textContent = error.message;
        for (const choice of buttons) choice.disabled = false;
      }
    };
  }
}
function npcPanel(id) {
  if (id === COLOSSEUM_CHALLENGE.id) {
    open(`<h2>Chọn đối thủ</h2><div class="auth-actions">${ROMAN_CHALLENGERS.map(opponent =>
      `<button class="primary" data-roman-opponent="${opponent.fighterId}">Đấu với ${opponent.name}</button>`
    ).join('')}<button id="roman-challenge-close">Đóng</button></div>`);
    const choices = content.querySelectorAll('[data-roman-opponent]');
    for (const button of choices) {
      button.onclick = async () => {
        for (const choice of choices) choice.disabled = true;
        const fighter = button.dataset.romanOpponent;
        if (network.managed) await network.send('colosseum-spar', { fighter });
        else game.startColosseumSpar(fighter);
        if (button.isConnected && modal.open) close();
      };
    }
    $('roman-challenge-close').onclick = close;
    return;
  }
  if (id === 'home-wardrobe') { wardrobePanel(); return; }
  if (id === 'home-entry' || id === 'home-exit' || id === 'modern-entry' || id === 'roof-entry' || id === 'mainhouse-inside-entry' || id === 'bar-side-entry' || id === 'prison-side-entry' || id === 'sewer-side-entry' || id === 'cave-side-entry' || id === 'colosseum-side-entry' || id === 'yuna-home-entry' || id === 'bar-entry' || id === 'prison-entry' || id === 'dojo-entry') {
    game.keys.clear(); game.target = null; game.analog = null;
    if (network.managed) network.send(id === 'bar-entry' ? 'enter-bar' : id === 'bar-side-entry' ? 'enter-bar-side' : id === 'prison-side-entry' ? 'enter-prison-side' : id === 'sewer-side-entry' ? 'enter-sewer-side' : id === 'cave-side-entry' ? 'enter-cave-side' : id === 'colosseum-side-entry' ? 'enter-colosseum-side' : id === 'prison-entry' ? 'enter-prison' : id === 'dojo-entry' ? 'enter-dojo' : id === 'yuna-home-entry' ? 'enter-yuna-home' : id === 'modern-entry' ? 'enter-modern' : id === 'roof-entry' ? 'enter-roof' : id === 'mainhouse-inside-entry' ? 'enter-mainhouse-inside' : id === 'home-entry' ? 'enter-home' : 'exit-home'); else { game.changeHome(id !== 'home-exit', id === 'bar-entry' ? 'bar' : id === 'bar-side-entry' ? 'bar_side' : id === 'prison-side-entry' ? 'prison_side' : id === 'sewer-side-entry' ? 'sewer_side' : id === 'cave-side-entry' ? 'cave_side' : id === 'colosseum-side-entry' ? 'colosseum_side' : id === 'prison-entry' ? 'prison' : id === 'dojo-entry' ? 'dojo' : id === 'yuna-home-entry' ? 'yuna' : id === 'modern-entry' ? 'modern' : id === 'roof-entry' ? 'roof' : id === 'mainhouse-inside-entry' ? 'mainhouse_inside' : 'player'); game.save(storage); }
    sync(); return;
  }
  const dojoNPC = game.nearestNPC();
  if (dojoNPC?.fighterId && dojoNPC.id === id) {
    heldAttack = false;
    game.target = null;
    if (network.managed) network.send('dojo-spar', { fighter: dojoNPC.fighterId });
    else if (game.startDojoSpar(dojoNPC.fighterId)) game.save(storage);
    sync();
    return;
  }
  if (activeScreen === 'shop' && activeShopId === id) { shopPage(id); return; }
  npcDrawer = true;
  try {
    if (Object.hasOwn(SHOP_NPCS, id)) {
      const npc = SHOP_NPCS[id];
      open(`<div class="shop-greeting"><div class="npc-seal">${{ weapondealer: '⚔', merchant: '⚔', blacksmith: '⚒', smith: '⚒', alchemist: '⚗', petkeeper: '✿', stable: '♞' }[id]}</div><div><div class="eyebrow">NGƯỜI DÂN ÁNH DƯƠNG</div><h2>${npc.name}</h2><p>${npc.intro}</p></div><button class="primary" id="open-npc-shop">Mua đồ →</button></div>`);
      $('open-npc-shop').onclick = () => shopPage(id);
    } else renderNpcPanel(id);
    decorateNpcDrawer(id);
  } finally { npcDrawer = false; }
}
function renderNpcPanel(id) {
  const p = game.p;
  if (id === 'snow_ranger') {
    open(`<div class="eyebrow">NỮ XẠ THỦ BẮC PHONG</div><h2>Cùng vượt qua bão tuyết?</h2><p>Mình là Yuna. Đường phía trước đầy sói tuyết và hộ vệ băng. Cho mình đi cùng nhé — khẩu súng trường này sẽ giúp bạn giữ khoảng cách với chúng.</p><p>Bắn <b>42 sát thương mỗi 1,4 giây</b>, tầm <b>21 m</b>. Đồng hành miễn phí đến khi bạn chết hoặc đăng xuất; sau đó hãy gặp lại Yuna.</p><button class="primary" id="invite-riflewoman" ${p.rifleAlly ? 'disabled' : ''}>${p.rifleAlly ? 'Yuna đang đồng hành' : 'Đồng ý, cùng đi nào!'}</button>`);
    $('invite-riflewoman').onclick = async () => { const button = $('invite-riflewoman'); button.disabled = true; try { if (network.managed) await network.send('invite-riflewoman'); else { game.inviteRiflewoman(); game.save(storage); } npcPanel(id); sync(); } catch (error) { toast(error.message); button.disabled = false; } };
  } else if (id === 'petkeeper') {
    open(`<div class="eyebrow">CỬA HÀNG THÚ CƯNG · AN</div><p>Bạn có ${goldLabel()} vàng. Mua rồi mở túi đồ B để trang bị.</p>${petSection(true)}`);
    bindPets(() => npcPanel(id));
  } else if (id === 'stable') {
    open(`<div class="eyebrow">CHUỒNG NGỰA · DŨNG</div><h2>Ngựa đồng hành</h2><p>Thuê một lần với 200 vàng, lưu cùng nhân vật. Khi cưỡi: <b>+80 máu tối đa</b> và <b>+50% tốc độ di chuyển</b>. Ngựa vẫn chịu giới hạn va chạm; đồng đội tăng tốc để theo kịp.</p><p>Lên/xuống ngựa giữ nguyên phần trăm máu, không hồi máu miễn phí. Nhấn <b>H</b> để lên/xuống bất cứ lúc nào ngoài hộp thoại.</p><p class="gold">Bạn có ${goldLabel()} vàng</p><button class="primary" id="rent-horse">${p.horse ? (p.mounted ? 'Xuống ngựa' : 'Lên ngựa') : 'Thuê ngựa · 200 vàng'}</button>`);
    $('rent-horse').onclick = async () => {
      const action = p.horse ? 'mount' : 'rent-horse';
      if (network.managed) await network.send(action);
      else { if (p.horse) game.toggleMount(); else game.rentHorse(); game.save(storage); }
      npcPanel(id); sync();
    };
  } else if (id === 'healer') {
    open(`<div class="eyebrow">ĐỒNG ĐỘI THUÊ · LINH</div><h2>Nữ pháp sư cầm trượng</h2><p>Linh đi theo bạn và tự hồi 25 HP mỗi 3 giây khi bạn mất máu, trong tầm 9 m và không bị vật cản che khuất.</p><p>Đồng hành đến khi bạn chết hoặc đăng xuất; sau đó cần thuê lại. Linh có thể đi cùng Bình.</p><p class="gold">Bạn có ${goldLabel()} vàng · Giá thuê: 100 vàng</p><button class="primary" id="hire-healer" ${p.healer ? 'disabled' : ''}>${p.healer ? 'Linh đang đồng hành' : 'Thuê Linh · 100 vàng'}</button>`);
    $('hire-healer').onclick = async () => {
      if (network.managed) await network.send('hire-healer');
      else { game.hireHealer(); game.save(storage); }
      npcPanel(id); sync();
    };
  } else if (id === 'bulma') {
    open(`<div class="eyebrow">GARAGE · BULMA</div><h2>Siêu xe Dodge Challenger</h2><p>Chiếc Dodge Challenger cơ bắp giúp tăng <b>+140 sinh lực tối đa</b> và <b>gấp đôi tốc độ chạy (280)</b>. Nhấn <b>H</b> hoặc nút Cưỡi để lên/xuống xe.</p><p class="gold">Bạn có ${goldLabel()} vàng · Giá: 500 vàng</p><button class="primary" id="buy-car" ${p.car ? 'disabled' : ''}>${p.car ? 'Đã sở hữu Dodge Challenger' : 'Mua Dodge Challenger · 500 vàng'}</button>`);
    $('buy-car').onclick = async () => {
      if (network.managed) await network.send('buy-car');
      else { game.buyCar(); game.save(storage); }
      npcPanel(id); sync();
    };
  } else if (id === 'hell_demon_1' || id === 'hell_demon_2' || id === 'hell_demon_3') {
    const lines = {
      hell_demon_1: ['Nữ Quỷ Rìu Đỏ', 'Cẩn thận dưới chân đấy, khách lữ hành. Dung nham ở Địa Ngục không tha cho ai đâu!'],
      hell_demon_2: ['Nữ Quỷ Hỏa Chùy', 'Cây chùy lửa này luôn rực cháy. Ngươi dám đi sâu vào vùng đất của quỷ giới sao?'],
      hell_demon_3: ['Nữ Quỷ Cánh Đỏ', 'Ta tuần tra quanh cây cầu đá này suốt ngày. Qua cầu là bờ tây đầy tháp đá cổ.']
    };
    const [title, text] = lines[id];
    open(`<div class="eyebrow">CƯ DÂN ĐỊA NGỤC</div><h2>${title}</h2><p>${text}</p>`);
  } else if (id === 'asuka' || id === 'asagi') {
    const lines = {
      asuka: ['Asuka', 'Thị Trấn Hoa Anh Đào thật yên bình, nhưng ta vẫn phải tuần tra đề phòng bọn rối Samurai.'],
      asagi: ['Asagi', 'Thanh kiếm của ta luôn sẵn sàng. Nếu đi về phía đông nữa ngươi sẽ tới Đền Rối Samurai đấy!']
    };
    const [title, text] = lines[id];
    open(`<div class="eyebrow">THỊ TRẤN HOA ANH ĐÀO</div><h2>${title}</h2><p>${text}</p>`);
  } else if (['a18', 'luffy', 'sadichan', 'chunli', 'cammy', 'mai', 'gojo', 'nier2b', 'niera2'].includes(id)) {
    const npc = NPCS.find(n => n.id === id);
    const active = p.extraAlly === id || (id === 'a18' && p.extraAlly === 'a18bunny');
    open(`<div class="eyebrow">ĐỒNG HÀNH MỚI · ${(npc?.name || id).toUpperCase()}</div><h2>${npc?.name || id}</h2><p>${npc?.role || 'Đồng hành miễn phí'}, tự động tấn công quái xung quanh (36 sát thương mỗi 0,42 giây).</p><div class="auth-actions"><button class="primary" id="recruit-extra">${active ? 'Cho rời đội' : `Mời ${npc?.name || id} đồng hành`}</button>${id === 'a18' ? '<button class="primary" id="recruit-a18b">Android 18 (Bunny)</button>' : ''}</div>`);
    $('recruit-extra').onclick = async () => {
      if (network.managed) await network.send('recruit-extra', { id });
      else { game.recruitExtraAlly(id); game.save(storage); }
      npcPanel(id); sync();
    };
    if ($('recruit-a18b')) $('recruit-a18b').onclick = async () => {
      if (network.managed) await network.send('recruit-extra', { id: 'a18bunny' });
      else { game.p.extraAlly = 'a18bunny'; game.extraAllyObj = { kind: 'a18bunny', x: p.x, y: p.y, facing: 1, cooldown: 0 }; game.save(storage); }
      close(); toast('Android 18 (Bunny) đã đồng hành!'); sync();
    };
  } else if (id === 'demon_queen') {
    const owned = ownedWeapons(p).includes('infernoBlade');
    open(`<div class="eyebrow">NỮ QUỶ HỎA NGỤC · KASSY</div><h2>Điện Hỏa Ngục</h2><p>Chào mừng kẻ lữ hành đã vượt qua Hang Rồng. Ta có thể trao cho ngươi <b>Rìu Hai Đầu Hỏa Ngục</b> với <b>3 kỹ năng lửa</b> (<b>0 — Liên Trảm</b>, <b>F — Thiên Hỏa Giáng Thế</b>, <b>G — Địa Ngục Bộc Phát</b>), hoặc đi cùng để <b>tăng ×10 MP tối đa và bỏ hồi chiêu</b>.</p><div class="auth-actions"><button class="primary" id="claim-demon-sword" ${owned ? 'disabled' : ''}>${owned ? 'Đã nhận Rìu Hai Đầu Hỏa Ngục' : 'Nhận Rìu Hai Đầu Hỏa Ngục'}</button><button class="primary" id="toggle-demon">${p.demonAlly ? 'Cho Kassy ở lại điện' : 'Mời Kassy đồng hành'}</button></div>`);
    $('claim-demon-sword').onclick = async () => {
      if (network.managed) await network.send('claim-demon-sword');
      else { game.claimDemonSword(); game.save(storage); }
      npcPanel(id); sync();
    };
    $('toggle-demon').onclick = async () => {
      const follow = !p.demonAlly;
      if (network.managed) await network.send('toggle-demon', { follow });
      else { game.toggleDemonAlly(follow); game.save(storage); }
      npcPanel(id); sync();
    };
  } else if (id === 'sakura_shrine') {
    const owned = ownedWeapons(p).includes('sakuraKatana');
    open(`<div class="eyebrow">ĐỀN ANH ĐÀO</div><h2>Anh Đào Thần Kiếm</h2><p>Thanh thần kiếm cổ xưa của vùng Hoa Anh Đào. Khi trang bị sẽ mở khóa kỹ năng <b>9 — Trảm kích</b> phóng kiếm khí chém quái từ xa.</p><button class="primary" id="claim-shrine" ${owned ? 'disabled' : ''}>${owned ? 'Đã nhận Anh Đào Thần Kiếm' : 'Nhận Anh Đào Thần Kiếm'}</button>`);
    $('claim-shrine').onclick = async () => {
      if (network.managed) await network.send('claim-shrine');
      else { game.claimShrineSword(); game.save(storage); }
      npcPanel(id); sync();
    };
  } else if (id === 'pham_duc') {
    open(`<div class="eyebrow">THƯƠNG THỦ · PHẠM ĐỨC THI</div><h2>Chiến binh luyện thương</h2><p>Phạm Đức Thi đang tuần tra ở đồng sói. Bạn có muốn mời anh ấy đi theo hỗ trợ đánh quái (30 sát thương mỗi 0,65 giây, miễn phí)?</p><button class="primary" id="toggle-spear">${p.spearAlly ? 'Cho Phạm Đức Thi ở lại đồng sói' : 'Mời Phạm Đức đồng hành'}</button>`);
    $('toggle-spear').onclick = async () => {
      const follow = !p.spearAlly;
      if (network.managed) await network.send('toggle-spear', { follow });
      else { game.toggleSpearAlly(follow); game.save(storage); }
      npcPanel(id); sync();
    };
  } else if (id === 'street-dodge') {
    open(`<div class="eyebrow">SIÊU XE · DODGE CHALLENGER</div><h2>Lái xe trên Khu Phố</h2><p>Chiếc Dodge Challenger cơ bắp đang đậu ngay trên đường phố. Khi lái sẽ <b>tăng gấp đôi tốc độ di chuyển (280)</b> và <b>+140 sinh lực tối đa</b>. Nhấn <b>H</b> bất cứ lúc nào để lên hoặc xuống xe.</p><div class="auth-actions"><button class="primary" id="drive-dodge-btn">🚗 Lên lái xe Dodge</button><button id="close-dodge-btn">Đóng</button></div>`);
    $('drive-dodge-btn').onclick = async () => {
      if (network.managed) await network.send('drive-dodge');
      else { game.driveStreetDodge(); game.save(storage); }
      close(); sync();
    };
    $('close-dodge-btn').onclick = close;
  } else if (id === 'roof-demon') {
    open(`<div class="eyebrow">SỨ GIẢ QUỶ GIỚI · SÂN THƯỢNG</div><h2>Cánh cổng dẫn tới Quỷ Giới</h2><p>Ta là <b>Nữ Quỷ Dẫn Đường</b>. Nếu ngươi đủ can đảm bước qua kết giới trên sân thượng này, ta có thể đưa ngươi tiến thẳng vào <b>Quỷ Giới</b> rực lửa dung nham.</p><div class="auth-actions"><button class="primary" id="enter-hell-side-btn">🔥 Đi tới Quỷ Giới</button><button id="close-roof-demon">Ở lại sân thượng</button></div>`);
    $('enter-hell-side-btn').onclick = async () => {
      if (network.managed) await network.send('enter-hell-side');
      else { game.changeHome(true, 'hell_side'); game.save(storage); }
      close(); sync();
    };
    $('close-roof-demon').onclick = close;
  } else if (id === 'prison-sadi') {
    open(`<div class="eyebrow">QUẢN NGỤC · SADI</div><h2>Trại giam Hoàng Thành</h2><p>Chào lữ khách, ta là <b>Quản Ngục Sadi</b> phụ trách khu ngục tối của Thành phố Trung Cổ. Mọi phạm nhân nguy hiểm đều bị giam giữ sau những song sắt dưới này — hãy giữ trật tự khi đi qua các tầng xà lim.</p>`);
  } else if (id === 'jjk-challenge') {
    open(`<div class="eyebrow">LĨNH VỰC CHÚ THUẬT · CHỌN BOSS</div><h2>Đối đầu Vua Nguyền Rủa hoặc Dị Giới Thần Tướng</h2><p>Chọn 1 trong 2 con Boss để bắt đầu trận chiến sinh tử. Bạn cũng có thể nhờ <b>Gojo Satoru</b> đồng hành hỗ trợ chiến đấu!</p><div class="auth-actions"><button class="primary" id="jjk-sukuna">⚔ Đấu Ryomen Sukuna</button><button class="primary" id="jjk-mahoraga">⚔ Đấu Mahoraga</button><button id="jjk-close">Đóng</button></div>`);
    $('jjk-sukuna').onclick = async () => {
      if (network.managed) await network.send('colosseum-spar', { fighter: 'sukuna' });
      else game.startColosseumSpar('sukuna');
      close(); sync();
    };
    $('jjk-mahoraga').onclick = async () => {
      if (network.managed) await network.send('colosseum-spar', { fighter: 'mahoraga' });
      else game.startColosseumSpar('mahoraga');
      close(); sync();
    };
    $('jjk-close').onclick = close;
  } else if (id === 'jjk-gojo') {
    const gojoActor = game.colosseumActors?.find(a => a.fighterId === 'gojo');
    open(`<div class="eyebrow">CHÚ THUẬT SƯ ĐẶC CẤP · GOJO SATORU</div><h2>${gojoActor?.active ? 'Đang đồng hành cùng bạn' : 'Lĩnh Vực Chú Thuật (JJK)'}</h2><p>Nơi đây đang bị phong ấn bởi hai thực thể nguyền rủa cực mạnh: <b>Ryomen Sukuna</b> và <b>Mahoraga</b>. Ngươi muốn tự mình đối đầu hay nhờ ta đồng hành hỗ trợ?</p><div class="auth-actions"><button class="primary" id="jjk-gojo-follow">${gojoActor?.active ? 'Đứng chờ tại đây' : '✦ Nhờ Gojo đồng hành'}</button><button id="jjk-gojo-sukuna">⚔ Đấu Sukuna</button><button id="jjk-gojo-mahoraga">⚔ Đấu Mahoraga</button><button id="jjk-gojo-exit">🚪 Về Khu Phố</button><button id="jjk-gojo-close">Đóng</button></div>`);
    $('jjk-gojo-follow').onclick = async () => {
      const follow = !gojoActor?.active;
      if (network.managed) await network.send('toggle-colosseum-follow', { fighter: 'gojo', follow });
      else game.toggleColosseumFollow('gojo', follow);
      close(); sync();
    };
    $('jjk-gojo-sukuna').onclick = async () => {
      if (network.managed) await network.send('colosseum-spar', { fighter: 'sukuna' });
      else game.startColosseumSpar('sukuna');
      close(); sync();
    };
    $('jjk-gojo-mahoraga').onclick = async () => {
      if (network.managed) await network.send('colosseum-spar', { fighter: 'mahoraga' });
      else game.startColosseumSpar('mahoraga');
      close(); sync();
    };
    $('jjk-gojo-exit').onclick = async () => {
      if (network.managed) await network.send('exit-home');
      else { game.changeHome(false); game.save(storage); }
      close(); sync();
    };
    $('jjk-gojo-close').onclick = close;
  } else if (['colosseum-marl', 'colosseum-mino', 'colosseum-rebecca', 'street-cammy', 'street-chunli', 'street-mai', 'street-gojo', 'hell-demon2', 'hell-demon3', 'japan-yamato', 'ninja-asagi', 'ninja-asuka', 'ninja-sakura', 'ninja-twintail', 'cave-elda', 'cave-delva', 'cave-misery', 'city-2b', 'city-a2'].includes(id)) {
    const actor = game.colosseumActors?.find(a => a.id === id);
    if (!actor) return;
    const inArena = p.homeId === (actor.homeId || 'colosseum_side') && !['cave_side', 'city_side'].includes(actor.homeId || 'colosseum_side');
    const bios = {
      marl: 'Võ sĩ quyền cước nhanh nhẹn luôn tập luyện trên cát Đấu Trường. Có thể đi theo hỗ trợ hoặc đấu tập cận chiến.',
      mino: 'Chiến binh cầm đại phủ dũng mãnh của Đấu Trường Hoàng Thành. Sức đánh mạnh mẽ khi đồng hành hoặc đấu tập.',
      rebecca: 'Nữ đấu sĩ kiếm thuật chuẩn xác đang canh giữ sảnh Đấu Trường. Sẵn sàng đồng hành hoặc tỷ thí giao hữu.',
      cammy: 'Đặc nhiệm Delta Red với tốc độ ra đòn chớp nhoáng trên phố Tây. Sẵn sàng đồng hành hoặc tỷ thí cùng bạn.',
      chunli: 'Thanh tra Interpol tinh thông Bách Liệt Cước và Khí Công Chưởng. Có thể mời đi theo hoặc thách đấu trực tiếp.',
      mai: 'Nữ ninja Shiranui sử dụng quạt lửa uyển chuyển. Có thể đồng hành chiến đấu hoặc tỷ thí giao hữu.',
      gojo: 'Chú Thuật Sư Đặc Cấp sở hữu Vô Hạn Chú Thuật đang đứng tại góc Khu Phố Hiện Đại. Có thể mời đồng hành hoặc tỷ thí giao hữu.',
      hell_demon2: 'Nữ Quỷ sử dụng Hỏa Chùy rực lửa tuần tra dưới vực dung nham Quỷ Giới.',
      hell_demon3: 'Nữ Quỷ Cánh Đỏ cầm đại rìu canh giữ các tầng đá obsidian trong Quỷ Giới.',
      yamato: 'Kiếm sĩ mạnh mẽ trấn giữ cổng Thị Trấn Hoa Anh Đào. Sẵn sàng đồng hành hoặc tỷ thí cùng bạn.',
      asagi: 'Nữ ninja huyền thoại của Làng Ninja. Sẵn sàng đồng hành chiến đấu hoặc tỷ thí giao hữu.',
      asuka: 'Kunoichi Hoa Anh Đào nhanh nhẹn tại Làng Ninja. Có thể mời đi theo hoặc đấu tập.',
      sakura: 'Nữ kiếm sĩ kiên cường canh giữ Làng Ninja. Sẵn sàng đồng hành hoặc tỷ thí cùng bạn.',
      twintail_ninja: 'Nữ ninja song bím tinh thông Ninjitsu. Có thể đồng hành hoặc đấu tập trực tiếp.',
      elda: 'Nữ chiến binh cầm đại phủ đầy uy lực đang chờ trong Hang Động Ngầm. Có thể chọn đồng hành cùng bạn.',
      delva: 'Thánh kỵ sĩ mang đại kiếm và khiên tròn sẵn sàng bảo vệ bạn trên mọi nẻo đường.',
      misery: 'Nữ pháp sư hắc ám tinh thông phép thuật xoáy tím, có thể đồng hành hỗ trợ chiến đấu.',
      nier2b: 'Chiến binh YoRHa 2B với kiếm thuật chuẩn xác đang chờ tại Thành Phố Trung Cổ. Có thể chọn đồng hành cùng bạn.',
      niera2: 'Chiến binh YoRHa A2 mạnh mẽ và quyết đoán đang chờ tại Thành Phố Trung Cổ. Có thể chọn đồng hành cùng bạn.'
    };
    const homeLabel = (actor.homeId || 'colosseum_side') === 'street_west' ? 'Chờ chiến tại Khu Phố Tây' : (actor.homeId || 'colosseum_side') === 'street' ? 'Đứng chờ tại góc Khu Phố Hiện Đại' : (actor.homeId || 'colosseum_side') === 'hell_side' ? 'Tuần tra tại Quỷ Giới' : (actor.homeId || 'colosseum_side') === 'japan_side' ? 'Trấn giữ Thị Trấn Hoa Anh Đào' : (actor.homeId || 'colosseum_side') === 'ninja_village' ? 'Đứng chờ tại Làng Ninja' : (actor.homeId || 'colosseum_side') === 'cave_side' ? 'Đứng chờ trong Hang Động Ngầm' : (actor.homeId || 'colosseum_side') === 'city_side' ? 'Đứng chờ tại Thành Phố Trung Cổ' : 'Chờ chiến tại Đấu Trường';
    const isGojoInJjk = actor.fighterId === 'gojo' && p.homeId === 'jjk_side';
    const isGojoOnStreet = actor.fighterId === 'gojo' && p.homeId === 'street';
    open(`<div class="eyebrow">${actor.title.toUpperCase()} · ${actor.name.toUpperCase()}</div><h2>${actor.active ? 'Đang đồng hành cùng bạn' : homeLabel}</h2><p>${bios[actor.fighterId] || ''}</p><div class="auth-actions">${isGojoOnStreet ? '<button class="primary" id="gojo-enter-jjk">🌀 Đến Lĩnh Vực Chú Thuật (JJK)</button>' : ''}${isGojoInJjk ? '<button class="primary" id="gojo-boss-sukuna">⚔ Đấu Sukuna</button><button class="primary" id="gojo-boss-mahoraga">⚔ Đấu Mahoraga</button>' : ''}${inArena ? '<button class="primary" id="colosseum-spar">⚔ Thách đấu</button>' : ''}<button class="${inArena || isGojoOnStreet || isGojoInJjk ? '' : 'primary'}" id="colosseum-follow">${actor.active ? 'Đứng chờ tại đây' : '✦ Đồng hành'}</button><button id="colosseum-close">Đóng</button></div>`);
    if ($('gojo-enter-jjk')) {
      $('gojo-enter-jjk').onclick = async () => {
        if (network.managed) await network.send('enter-jjk-side');
        else { game.changeHome(true, 'jjk_side'); game.save(storage); }
        close(); sync();
      };
    }
    if ($('gojo-boss-sukuna')) {
      $('gojo-boss-sukuna').onclick = async () => {
        if (network.managed) await network.send('colosseum-spar', { fighter: 'sukuna' });
        else game.startColosseumSpar('sukuna');
        close(); sync();
      };
    }
    if ($('gojo-boss-mahoraga')) {
      $('gojo-boss-mahoraga').onclick = async () => {
        if (network.managed) await network.send('colosseum-spar', { fighter: 'mahoraga' });
        else game.startColosseumSpar('mahoraga');
        close(); sync();
      };
    }
    if ($('colosseum-spar')) {
      $('colosseum-spar').onclick = async () => {
        if (network.managed) await network.send('colosseum-spar', { fighter: actor.fighterId });
        else game.startColosseumSpar(actor.fighterId);
        close(); sync();
      };
    }
    $('colosseum-follow').onclick = async () => {
      const follow = !actor.active;
      if (network.managed) await network.send('toggle-colosseum-follow', { fighter: actor.fighterId, follow });
      else game.toggleColosseumFollow(actor.fighterId, follow);
      close(); sync();
    };
    $('colosseum-close').onclick = close;
  } else if (id === 'marl') {
    open(`<div class="eyebrow">VÕ SĨ ĐẤU TRƯỜNG · MARL</div><h2>Khởi động trên cát đấu trường</h2><p>Chạy quanh đấu trường mỗi ngày giúp giữ thể lực! Nếu muốn tỷ thí với đối thủ thực thụ, hãy nói chuyện với Rebecca ở cổng phía đông.</p>`);
  } else if (id === 'village-elara') {
    const claimed = ownedWeapons(p).includes('ironSword');
    open(`<div class="eyebrow">TRƯỞNG LÀNG · ELARA</div><h2>${claimed ? 'Chào mừng đến Làng Ánh Dương' : 'Món quà dành cho lữ khách'}</h2><p>${claimed ? 'Chào lữ khách! Đây là ngôi làng yên bình của Aetheria. Các <b>Lính canh</b> đang đi tuần tra quanh làng để bảo vệ dân làng. Hãy mở <b>Túi đồ (B)</b> để trang bị <b>Kiếm Sắt</b> bất cứ lúc nào.' : 'Khu rừng phía đông đang có sói hoang quấy phá. Hãy nhận thanh <b>Kiếm Sắt</b> miễn phí này để tự vệ và bảo vệ ngôi làng!'}</p><div style="display:flex;align-items:center;gap:12px;margin:8px 0 14px"><canvas data-weapon-art="ironSword" width="76" height="68" aria-label="Kiếm Sắt"></canvas><div><b>Kiếm Sắt</b><div style="opacity:.82;font-size:13px">${WEAPONS.ironSword.damage}+${WEAPONS.ironSword.scaling}/cấp sát thương · Miễn phí từ Trưởng làng (hoặc mua ở Thợ rèn)</div></div></div><div class="auth-actions"><button class="primary" id="claim-chief-sword" ${claimed ? 'disabled' : ''}>${claimed ? 'Đã nhận Kiếm Sắt' : 'Nhận Kiếm Sắt · Miễn phí'}</button><button id="close-village-elara">Đóng</button></div>`);
    const preview = content.querySelector('[data-weapon-art="ironSword"]');
    if (preview) {
      const pc = preview.getContext('2d'); pc.imageSmoothingEnabled = false;
      loadIronSwordSprite()?.then(() => { if (preview.isConnected) drawWeapon(pc, 'ironSword', 22, 52); });
    }
    $('claim-chief-sword').onclick = async () => {
      if (network.managed) await network.send('claim-chief-sword');
      else { game.claimChiefSword(); game.save(storage); }
      npcPanel(id); sync();
    };
    $('close-village-elara').onclick = close;
  } else if (id === 'forrest-boudica') {
    const b = game.forrestBoudica;
    const active = !!b?.active;
    open(`<div class="eyebrow">THỢ SĂN QUÁI · BOUDICA</div><h2>${active ? 'Đang đồng hành cùng bạn' : 'Đồng hành săn sói'}</h2><p>${active ? 'Tôi đang theo sát và hỗ trợ bạn tiêu diệt đàn sói trong rừng. Bạn muốn tôi tiếp tục đi theo hay đứng chờ tại đây?' : 'Khu rừng này đầy sói hoang hung dữ. Bạn có muốn tôi đồng hành, đi theo bảo vệ và chiến đấu cùng bạn không?'}</p><div class="auth-actions"><button class="primary" id="toggle-boudica">${active ? 'Đứng chờ tại đây' : 'Đồng hành cùng tôi'}</button><button id="close-forrest-boudica">Đóng</button></div>`);
    $('toggle-boudica').onclick = () => {
      if (game.forrestBoudica) {
        game.forrestBoudica.active = !active;
        if (!game.forrestBoudica.active) {
          game.forrestBoudica.walking = false;
          game.forrestBoudica.running = false;
        }
        game.emit('toast', game.forrestBoudica.active ? 'Boudica đã đồng hành cùng bạn!' : 'Boudica sẽ đứng chờ tại đây.');
      }
      close(); sync();
    };
    $('close-forrest-boudica').onclick = close;
  } else if (id === 'mainhouse-perona') {
    open(`<div class="eyebrow">CÔNG CHÚA MA · PERONA</div><h2>Quay về Thế Giới Thường</h2><p>Horohorohoro! Bạn muốn rời khỏi ngôi nhà ở <b>Aetheria</b> để quay về <b>Thế Giới Thường</b> không?</p><div class="auth-actions"><button class="primary" id="leave-aetheria">Về thế giới thường</button><button id="stay-aetheria">Ở lại Aetheria</button></div>`);
    $('leave-aetheria').onclick = async () => {
      if (network.managed) await network.send('travel-normal-world');
      else { game.travelNormalWorld(); game.save(storage); }
      close(); sync();
    };
    $('stay-aetheria').onclick = close;
  } else if (id === 'street-perona' || id === 'perona') {
    const fromStreet = id === 'street-perona';
    open(`<div class="eyebrow">CÔNG CHÚA MA · PERONA</div><h2>${fromStreet ? 'Bạn muốn đi đâu?' : 'Vùng Đất Halloween'}</h2><p>${fromStreet ? 'Horohorohoro! Bạn muốn khám phá Aetheria hay ghé khu rừng bí ngô?' : 'Horohorohoro! Khu rừng bí ngô và lâu đài ma ám đang chờ bạn. Bạn có muốn bước vào <b>Vùng Đất Halloween</b> không?'}</p><div class="auth-actions">${fromStreet ? '<button class="primary" id="enter-aetheria">Đến Aetheria</button>' : ''}<button class="primary" id="enter-halloween">Đến Vùng Đất Halloween</button><button id="stay-with-perona">Đóng</button></div>`);
    $('enter-halloween').onclick = async () => {
      if (network.managed) await network.send('travel-halloween');
      else game.travelHalloween(true);
      close();
    };
    if (fromStreet) {
      $('enter-aetheria').onclick = async () => {
        if (network.managed) await network.send('travel-aetheria');
        else game.travelAetheria();
        close();
      };
    }
    $('stay-with-perona').onclick = close;
  } else if (id === 'perona_return') {
    open(`<div class="eyebrow">CÔNG CHÚA MA · PERONA</div><h2>Trở về Thành Phố</h2><p>Bạn muốn rời khỏi Vùng Đất Halloween và quay lại <b>Thành Phố Ánh Dương</b> không?</p><button class="primary" id="leave-halloween">Trở về Thành Phố</button>`);
    $('leave-halloween').onclick = async () => {
      if (network.managed) await network.send('travel-village');
      else { game.travelHalloween(false); game.save(storage); }
      close(); sync();
    };
  } else if (id === 'chief') {
    const claimed = ownedWeapons(p).includes('ironSword');
    open(`<div class="eyebrow">TRƯỞNG LÀNG · ELARA</div><h2>${claimed ? 'Chúc bạn lên đường bình an!' : 'Món quà dành cho người bảo vệ làng'}</h2><p>${claimed ? 'Bạn đã sở hữu Kiếm Sắt. Hãy mở Túi đồ (B) để đổi vũ khí bất cứ lúc nào.' : 'Ngôi làng đang bị sói hoang quấy phá. Hãy nhận thanh <b>Kiếm Sắt</b> miễn phí này để tự vệ và bảo vệ mọi người!'}</p><button class="primary" id="claim-chief-sword" ${claimed ? 'disabled' : ''}>${claimed ? 'Đã nhận Kiếm Sắt' : 'Nhận Kiếm Sắt'}</button>`);
    $('claim-chief-sword').onclick = async () => {
      if (network.managed) await network.send('claim-chief-sword');
      else { game.claimChiefSword(); game.save(storage); }
      npcPanel(id); sync();
    };
  } else if (id === 'hyori') {
    open(`<div class="eyebrow">SẠP NÔNG SẢN · HYORI</div><h2>Nông sản tươi mới của làng</h2><p>Chào mừng bạn ghé sạp nông sản ở góc làng! Bạn đang có <b class="gold">${goldLabel()} vàng</b>. Nông sản tươi giúp hồi phục thể lực ngay khi mua.</p><div class="items">${Object.entries(PRODUCE_SHOP).map(([itemId, item]) => `<div class="item"><span><b>${item.name}</b> · ${item.desc}</span><button class="primary" data-produce="${itemId}" ${game.canSpendGold(item.price) ? '' : 'disabled'}>Mua · ${item.price} vàng</button></div>`).join('')}</div>`);
    content.querySelectorAll('[data-produce]').forEach(btn => {
      btn.onclick = async () => {
        btn.disabled = true;
        const itemId = btn.dataset.produce;
        if (network.managed) await network.send('buy-produce', { item: itemId });
        else { game.buyProduce(itemId); game.save(storage); }
        npcPanel(id); sync();
      };
    });
  } else if (id === 'rebecca') {
    open(`<div class="eyebrow">NỮ ĐẤU SĨ ĐẤU TRƯỜNG</div><h2>Rebecca</h2><p>Cô ấy đang đứng gác tại cửa Đấu Trường. Bạn muốn thách đấu tập luyện hay mời Rebecca đồng hành cùng mình?</p><div class="auth-actions"><button class="primary" id="spar-rebecca">⚔ Đấu tập</button><button class="primary" id="invite-rebecca" ${p.rebeccaAlly ? 'disabled' : ''}>${p.rebeccaAlly ? 'Đang đồng hành' : '✦ Đồng hành'}</button></div>`);
    $('spar-rebecca').onclick = async () => {
      if (network.managed) await network.send('spar-rebecca');
      else { game.startRebeccaSpar(); game.save(storage); }
      close(); sync();
    };
    $('invite-rebecca').onclick = async () => {
      const btn = $('invite-rebecca'); btn.disabled = true;
      try {
        if (network.managed) await network.send('invite-rebecca');
        else { game.inviteRebecca(); game.save(storage); }
        npcPanel(id); sync();
      } catch (error) { toast(error.message); btn.disabled = false; }
    };
  } else if (id === 'a2') {
    open(`<div class="eyebrow">CHIẾN BINH THÀNH PHỐ ÁNH DƯƠNG</div><h2>A2</h2><p>Nữ chiến binh sở hữu thanh đại đao sắc bén tại quảng trường Thành Phố Ánh Dương. Mời A2 đồng hành để cùng chiến đấu.</p><button class="primary" id="hire-a2" ${p.a2Ally ? 'disabled' : ''}>${p.a2Ally ? 'Đang đồng hành cùng bạn' : 'Mời đi cùng'}</button>`);
    $('hire-a2').onclick = async () => { const button = $('hire-a2'); button.disabled = true; try { if (network.managed) await network.send('invite-a2'); else { game.inviteA2(); game.save(storage); } npcPanel(id); sync(); } catch (error) { toast(error.message); button.disabled = false; } };
  } else if (id === 'b2') {
    open(`<div class="eyebrow">CHIẾN BINH THÀNH PHỐ ÁNH DƯƠNG</div><h2>2B</h2><p>Nữ chiến binh YoRHa tại quảng trường Thành Phố Ánh Dương. Mời 2B đồng hành để hỗ trợ chiến đấu cận chiến.</p><button class="primary" id="hire-b2" ${p.b2Ally ? 'disabled' : ''}>${p.b2Ally ? 'Đang đồng hành cùng bạn' : 'Mời đi cùng'}</button>`);
    $('hire-b2').onclick = async () => { const button = $('hire-b2'); button.disabled = true; try { if (network.managed) await network.send('invite-2b'); else { game.invite2B(); game.save(storage); } npcPanel(id); sync(); } catch (error) { toast(error.message); button.disabled = false; } };
  } else if (id === 'vampirella') {
    open(`<div class="eyebrow">NỮ MA CÀ RỒNG · VÙNG ĐẤT HALLOWEEN</div><h2>Vampirella</h2><p>Nữ ma cà rồng canh giữ vùng đất Halloween. Cô ấy sẽ đi theo và đánh quái gần bạn khi cả hai còn ở trong vùng này.</p><div class="auth-actions"><button class="primary" id="hire-vampirella">Đi theo hỗ trợ</button><button id="close-vampirella">Đóng</button></div>`);
    $('hire-vampirella').onclick = async () => {
      const button = $('hire-vampirella');
      button.disabled = true;
      if (network.managed) await network.send('invite-vampirella');
      else game.inviteVampirella();
      if (button.isConnected && modal.open) close();
    };
    $('close-vampirella').onclick = close;
  } else if (id === 'marguerite') {
    open(`<div class="eyebrow">CUNG THỦ RỪNG RẬM</div><h2>Marguerite</h2><p>Nữ cung thủ sống trong Rừng Rậm, bắn tên chính xác từ xa. Mời cô ấy đi cùng để được hỗ trợ tầm xa khi chiến đấu.</p><button class="primary" id="hire-marguerite" ${p.margueriteAlly ? 'disabled' : ''}>${p.margueriteAlly ? 'Đang đồng hành cùng bạn' : 'Mời đi cùng'}</button>`);
    $('hire-marguerite').onclick = async () => { const button = $('hire-marguerite'); button.disabled = true; try { if (network.managed) await network.send('invite-marguerite'); else { game.inviteMarguerite(); game.save(storage); } npcPanel(id); sync(); } catch (error) { toast(error.message); button.disabled = false; } };
  } else if (id === 'elda') {
    open(`<div class="eyebrow">CHIẾN BINH HANG ĐỘNG</div><h2>Elda</h2><p>Nữ chiến binh sử dụng đại phủ khổng lồ đang trú ẩn sâu trong Hang Động Rừng Rậm. Nhát chém của cô có thể làm rung chuyển cả mặt đất.</p><button class="primary" id="close-elda">Tạm biệt</button>`);
    $('close-elda').onclick = () => close();
  } else if (id === 'delva') {
    open(`<div class="eyebrow">HIỆP SĨ HANG ĐỘNG</div><h2>Delva</h2><p>Nữ hiệp sĩ khoác giáp bạc cầm trọng kiếm đang canh giữ trung tâm Hang Động Rừng Rậm cùng Elda và Misery.</p><button class="primary" id="close-delva">Tạm biệt</button>`);
    $('close-delva').onclick = () => close();
  } else if (id === 'misery') {
    open(`<div class="eyebrow">PHÁP SƯ HANG ĐỘNG</div><h2>Misery</h2><p>Nữ pháp sư hắc ám ẩn mình trong Hang Động Rừng Rậm, điều khiển ma thuật bóng tối và các luồng năng lượng tím bí ẩn.</p><button class="primary" id="close-misery">Tạm biệt</button>`);
    $('close-misery').onclick = () => close();
  } else if (id === 'yamato') {
    open(`<div class="eyebrow">CHIẾN BINH PHƯƠNG ĐÔNG</div><h2>Yamato</h2><p>Yamato đang đứng chờ ở đầu Thị Trấn Hoa Anh Đào. Bạn muốn thách đấu phân tài cao thấp hay mời Yamato đồng hành?</p><div class="auth-actions"><button class="primary" id="spar-yamato">⚔ Thách đấu</button><button class="primary" id="invite-yamato" ${p.yamatoAlly ? 'disabled' : ''}>${p.yamatoAlly ? 'Đang đồng hành' : '✦ Đồng hành'}</button></div>`);
    $('spar-yamato').onclick = async () => {
      if (network.managed) await network.send('spar-yamato');
      else { game.startYamatoSpar(); game.save(storage); }
      close(); sync();
    };
    $('invite-yamato').onclick = async () => {
      const button = $('invite-yamato'); button.disabled = true;
      try {
        if (network.managed) await network.send('invite-yamato');
        else { game.inviteYamato(); game.save(storage); }
        npcPanel(id); sync();
      } catch (error) { toast(error.message); button.disabled = false; }
    };
  } else if (id === 'saintress') {
    const atCathedral = p.scene === 'home' && p.homeId === 'city_east';
    open(`<div class="eyebrow">${atCathedral ? 'NHÀ THỜ · KHU PHỐ ĐÔNG' : 'THÁNH NỮ THÀNH PHỐ ÁNH DƯƠNG'}</div><h2>Thánh Nữ</h2><p>${atCathedral ? 'Thánh Nữ ban phước lành và tặng bình máu cho lữ khách ghé nhà thờ.' : 'Bạn có thể xin bình máu hoặc mời Thánh Nữ đi cùng để chiến đấu và trị thương theo thời gian.'}</p><div class="auth-actions"><button class="primary" id="claim-saintress-potion"><canvas class="health-potion-art" width="32" height="32" data-health-potion aria-hidden="true"></canvas> Nhận 2 bình máu</button>${atCathedral ? '' : `<button class="primary" id="hire-saintress" ${p.saintressAlly ? 'disabled' : ''}>${p.saintressAlly ? 'Đang đồng hành' : '✦ Đồng hành & Trị thương'}</button>`}</div>`);
    paintHealthPotionIcons(content);
    $('claim-saintress-potion').onclick = async () => {
      $('claim-saintress-potion').disabled = true;
      if (network.managed) await network.send('claim-saintress-potion');
      else { game.claimSaintressPotion(); game.save(storage); }
      npcPanel(id); sync();
    };
    if (atCathedral) return;
    $('hire-saintress').onclick = async () => {
      const button = $('hire-saintress'); button.disabled = true;
      try {
        if (network.managed) await network.send('invite-saintress');
        else { game.inviteSaintress(); game.save(storage); }
        npcPanel(id); sync();
      } catch (error) { toast(error.message); button.disabled = false; }
    };
  } else if (id === 'mino') {
    open(`<div class="eyebrow">CHIẾN BINH CÁNH ĐỒNG PHÍA BẮC</div><h2>Mino</h2><p>Nữ chiến binh cầm đại phủ đang tuần tra tại Cánh Đồng Phía Bắc. Mời Mino đi cùng để tăng sức mạnh chiến đấu.</p><button class="primary" id="hire-mino" ${p.minoAlly ? 'disabled' : ''}>${p.minoAlly ? 'Đang đồng hành cùng bạn' : 'Mời đi cùng'}</button>`);
    $('hire-mino').onclick = async () => { const button = $('hire-mino'); button.disabled = true; try { if (network.managed) await network.send('invite-mino'); else { game.inviteMino(); game.save(storage); } npcPanel(id); sync(); } catch (error) { toast(error.message); button.disabled = false; } };
  } else if (id === 'twintail_ninja') {
    const learned = (p.gear || []).includes('ninja_skin');
    open(`<div class="eyebrow">NỮ NINJA PHƯƠNG ĐÔNG</div><h2>Nữ Ninja</h2><p>Cô ấy luôn đồng hành sát cánh bên cạnh Nữ Kiếm Sĩ Sakura tại Thị Trấn Hoa Anh Đào. Học Ninjitsu để nhận Trang Phục Ninja và tuyệt kỹ Lốc Xoáy!</p><button class="primary" id="learn-ninjitsu">${learned ? 'Trang bị lại Trang Phục Ninja' : '🥷 Học Ninjitsu & Nhận Skin'}</button>`);
    $('learn-ninjitsu').onclick = async () => {
      if (network.managed) await network.send('learn-ninjitsu');
      else { game.learnNinjitsu(); game.save(storage); }
      npcPanel(id); sync();
    };
  } else if (id === 'sakura_samurai') {
    const learned = (p.gear || []).includes('ninja_skin');
    open(`<div class="eyebrow">NHÂN VẬT HỖ TRỢ</div><h2>Nữ Kiếm Sĩ</h2><p>Cô ấy đang đứng chờ tại Thị Trấn Hoa Anh Đào. Mời cô ấy đi cùng hoặc học Ninjitsu bí truyền.</p><div class="auth-actions"><button class="primary" id="hire-samurai" ${p.samuraiAlly ? 'disabled' : ''}>${p.samuraiAlly ? 'Đang đồng hành cùng bạn' : 'Mời đi cùng'}</button><button class="primary" id="learn-ninjitsu">${learned ? 'Trang bị lại Trang Phục Ninja' : '🥷 Học Ninjitsu'}</button></div>`);
    $('learn-ninjitsu').onclick = async () => {
      if (network.managed) await network.send('learn-ninjitsu');
      else { game.learnNinjitsu(); game.save(storage); }
      npcPanel(id); sync();
    };
    $('hire-samurai').onclick = async () => {
      if (network.managed) await network.send('hire-samurai');
      else { game.hireSamurai(); game.save(storage); }
      npcPanel(id); sync();
    };
  } else if (id === 'mercenary') {
    open(`<div class="eyebrow">ĐỒNG ĐỘI THUÊ · BÌNH</div><h2>Lính AK đội mũ cối</h2><p>Bình sẽ đi theo bạn, tự bắn quái trong tầm 13 m. Mỗi loạt gây 12 sát thương, cách nhau 0,45 giây. Quái bị hạ vẫn cho bạn vàng, EXP và tiến độ nhiệm vụ.</p><p>Đồng hành đến khi bạn chết hoặc đăng xuất; sau đó cần thuê lại. Mỗi nhân vật có một lính thuê.</p><p class="gold">Bạn có ${goldLabel()} vàng · Giá thuê: 100 vàng</p><button class="primary" id="hire-companion" ${p.companion ? 'disabled' : ''}>${p.companion ? 'Bình đang đồng hành' : 'Thuê Bình · 100 vàng'}</button>`);
    $('hire-companion').onclick = async () => {
      if (network.managed) await network.send('hire-companion');
      else { game.hireCompanion(); game.save(storage); }
      npcPanel(id); sync();
    };
  } else if (id === 'smith') {
    open(`<div class="eyebrow">LÒ RÈN · GORN</div><h2>Trang bị cho hành trình</h2><p>Mua từng món rồi trang bị trong hành trang. Mũ, giáp, áo choàng, giày và khiên có ô riêng.</p><p class="gold">◈ ${goldLabel()} vàng</p><div class="forge-grid">${Object.entries(GEAR).map(([key, item]) => `<article class="forge-item"><canvas class="forge-icon" width="64" height="64" data-gear-art="${key}" aria-label="${item.name}"></canvas><div><small>${GEAR_SLOTS[item.slot]}</small><h3>${item.name}</h3><p>${item.description}</p></div><button class="primary" data-gear-buy="${key}" ${p.gear.includes(key) || !game.canSpendGold(item.price) ? 'disabled' : ''}>${p.gear.includes(key) ? 'Đã sở hữu' : `Mua · ${item.price} vàng`}</button></article>`).join('')}</div>`);
    content.querySelectorAll('[data-gear-art]').forEach(canvas => drawGearIcon(canvas, canvas.dataset.gearArt));
    content.querySelectorAll('[data-gear-buy]').forEach(button => button.onclick = async () => {
      button.disabled = true;
      if (network.managed) await network.send('buy-gear', { gear: button.dataset.gearBuy });
      else { game.buyGear(button.dataset.gearBuy); game.save(storage); }
      npcPanel(id); sync();
    });
  } else if (id === 'alchemist') {
    const items = Object.entries(SHOP).filter(([, it]) => it.npc === id);
    const next = (p.armor || 0) + 1;
    const title = id === 'alchemist' ? ['NHÀ GIẢ KIM · MIRA', 'Bình thuốc của Mira', 'Bình máu hồi 80 HP, bình mana hồi 60 MP (phím R). Mua theo gói để rẻ hơn.'] : ['THỢ RÈN · GORN', 'Giáp của Gorn', `Mỗi cấp giáp giảm 2 sát thương từ quái. Giáp hiện tại: cấp ${p.armor || 0}/3. Mua theo thứ tự da → xích → thép.`];
    open(`<div class="eyebrow">${title[0]}</div><h2>${title[1]}</h2><p>${title[2]}</p><p class="gold">Bạn có ${goldLabel()} vàng · Bình máu ${p.potions} · Bình mana ${p.mpPotions || 0}</p><div class="items">${items.map(([key, it]) => {
      const locked = it.armor && it.armor !== next;
      const label = it.armor && it.armor <= (p.armor || 0) ? 'Đã sở hữu' : `Mua · ${it.price} vàng`;
      return `<div class="item">${it.name}<button class="primary" data-shop="${key}" ${locked || (it.armor && it.armor <= (p.armor || 0)) || !game.canSpendGold(it.price) ? 'disabled' : ''}>${label}</button></div>`;
    }).join('')}</div>`);
    content.querySelectorAll('[data-shop]').forEach(b => b.onclick = async () => {
      if (network.managed) await network.send('buy-item', { item: b.dataset.shop });
      else { game.buyItem(b.dataset.shop); game.save(storage); }
      npcPanel(id); sync();
    });
  } else if (id === 'gifter') {
    open(`<div class="eyebrow">QUÀ TÂN THỦ · TOM</div><h2>Món quà chào mừng</h2><p>Tom tặng mỗi nhân vật một gói quà một lần: 50 vàng, 3 bình máu và 2 bình mana.</p><button class="primary" id="claim-gift" ${p.gift ? 'disabled' : ''}>${p.gift ? 'Đã nhận quà' : 'Nhận quà'}</button>`);
    $('claim-gift').onclick = async () => {
      if (network.managed) await network.send('claim-gift');
      else { game.claimGift(); game.save(storage); }
      npcPanel(id); sync();
    };
  } else if (id === 'daily') {
    const claimed = p.daily?.day === dayKey(), streak = p.daily?.streak || 0;
    open(`<div class="eyebrow">THƯỞNG HẰNG NGÀY · SERA</div><h2>Điểm danh mỗi ngày</h2><p>Nhận thưởng mỗi ngày và giữ chuỗi liên tiếp để được nhiều hơn. Ngày 3+ có bình mana, ngày 7 nhận thưởng lớn (+100 vàng, 3 bình máu, 3 bình mana). Bỏ lỡ một ngày sẽ làm chuỗi quay lại ngày 1.</p><p class="gold">Chuỗi hiện tại: ${streak}/7</p><button class="primary" id="claim-daily" ${claimed ? 'disabled' : ''}>${claimed ? 'Hôm nay đã nhận' : 'Nhận thưởng hôm nay'}</button>`);
    $('claim-daily').onclick = async () => {
      if (network.managed) await network.send('claim-daily');
      else { game.claimDaily(); game.save(storage); }
      npcPanel(id); sync();
    };
  } else if (id === 'elara') {
    const done = p.quest >= 2,
      ready = p.quest === 1 && p.kills >= 5;
    open(`<div class="eyebrow">TRƯỞNG LÀNG · ELARA</div><h2>${done ? 'Người hùng Ánh Dương' : ready ? 'Thung lũng ghi nhớ bạn' : 'Một lời nhờ cậy'}</h2><p>${done ? 'Nhờ có bạn, con đường qua rừng đã an toàn hơn. Hãy tiếp tục rèn luyện, hiệp sĩ trẻ.' : ready ? 'Bạn đã đánh bại những Slime quấy phá khu rừng. Đây là phần thưởng xứng đáng!' : 'Những Slime bên kia cây cầu đang làm người dân lo sợ. Bạn có thể hạ 5 Slime xanh để giúp chúng tôi không?'}</p><p class="gold">${done ? 'Nhiệm vụ đã hoàn thành.' : 'Phần thưởng: 80 vàng · 120 EXP'}</p><button class="primary" id="accept">${done ? 'Tiếp tục hành trình' : ready ? 'Nhận phần thưởng' : p.quest === 1 ? `Đã hạ ${Math.min(5, p.kills)} / 5 Slime` : 'Tôi sẽ giúp ngôi làng'}</button>`);
    $('accept').onclick = () => {
      game.acceptQuest();
      close();
    };
  } else if (id === 'weapondealer') {
    const stock = Object.keys(WEAPONS).filter(weapon => weaponSoldBy(weapon, id));
    open(`<h2>Vũ khí tầm xa</h2><p>Bạn có <b class="gold">${goldLabel()} vàng</b>.</p><div class="items weapon-grid">${stock.map(weapon => weaponCard(weapon, true)).join('')}</div>`);
    bindWeapons(() => shopPage(id));
  } else if (id === 'blacksmith') {
    open(`<div class="eyebrow">LÒ RÈN · THỢ RÈN</div><h2>Kho vũ khí của Thợ rèn</h2><p>Bạn có <b class="gold">${goldLabel()} vàng</b>. Mua để sở hữu; chọn Trang bị trong túi đồ để đổi vũ khí. Mỗi nhân vật chỉ cầm một món.</p><div class="items weapon-grid">${Object.keys(WEAPONS).filter(wId => weaponSoldBy(wId, 'blacksmith')).map(wId => weaponCard(wId, true)).join('')}</div>`);
    bindWeapons(() => npcPanel('blacksmith'));
  } else {
    open(`<div class="eyebrow">NHÀ BUÔN · ORIN</div><h2>Kho vũ khí của Orin</h2><p>Bạn có <b class="gold">${goldLabel()} vàng</b>. Mua để sở hữu; chọn Trang bị trong túi đồ để đổi vũ khí. Mỗi nhân vật chỉ cầm một món.</p><div class="items weapon-grid">${Object.keys(WEAPONS).filter(id => weaponSoldBy(id, 'merchant')).map(id => weaponCard(id, true)).join('')}</div><div class="items"><div class="item"><span class="potion-item"><canvas class="health-potion-art" width="32" height="32" data-health-potion aria-hidden="true"></canvas>Bình máu · Hồi 80 HP</span><button class="primary" id="buy-potion" ${game.canSpendGold(SHOP.potion.price) ? '' : 'disabled'}>Mua · ${SHOP.potion.price} vàng</button></div><div class="item">Nghỉ tại làng<button class="primary" id="rest">Hồi HP/MP · Miễn phí</button></div></div>`);
    bindWeapons(() => npcPanel('merchant'));
    paintHealthPotionIcons(content);
    $('buy-potion').onclick = async () => {
      $('buy-potion').disabled = true;
      if (network.managed) await network.send('buy-potion');
      else if (game.buyItem('potion')) game.save(storage);
      npcPanel('merchant');
      sync();
    };
    $('rest').onclick = async () => {
      if (network.managed) {
        await network.send('rest');
        close();
        return;
      }
      p.hp = maxHp(p);
      p.mp = maxMp(p);
      close();
      toast('Sinh lực và năng lượng đã hồi phục.');
    };
  }
}
function panel(type) {
  if (type === 'inventory' || type === 'character') {
    profileTab = type;
    embeddedProfile = false;
  }
  const tabsHtml = `<div class="auth-tabs modal-profile-tabs"><button type="button" id="tab-modal-character" class="${type === 'character' ? 'selected' : ''}">Chỉ số & Nhân vật</button><button type="button" id="tab-modal-inventory" class="${type === 'inventory' ? 'selected' : ''}">Túi đồ</button></div>`;
  const bindTabs = () => {
    modal.classList.add('arsenal-modal');
    if ($('tab-modal-character')) $('tab-modal-character').onclick = () => panel('character');
    if ($('tab-modal-inventory')) $('tab-modal-inventory').onclick = () => panel('inventory');
  };
  const p = game.p;
  if (type === 'inventory') {
    open(`${tabsHtml}<div id="rpg-bag"></div>`);
    bindTabs();
    inventoryView($('rpg-bag'), p, {
      gold: goldLabel(), portrait: canvas => drawPortrait(canvas, renderer, p),
      act: async item => {
        if (['potion', 'mana'].includes(item.id)) { close(); game.action(item.id); sync(); return; }
        const action = item.gear ? 'equip-gear' : item.art ? 'equip-weapon' : item.pet ? 'equip-pet' : 'mount';
        const value = item.art || (item.equipped ? null : item.pet);
        if (item.gear) {
          if (network.managed) await network.send(action, { gear: item.equipped ? null : item.gear, slot: item.slot });
          else { game.equipGear(item.equipped ? null : item.gear, item.slot); game.save(storage); }
        } else if (network.managed) await network.send(action, action === 'equip-weapon' ? { weapon: value } : action === 'equip-pet' ? { pet: value } : {});
        else { if (item.art) game.equipWeapon(value); else if (item.pet) game.equipPet(value); else game.toggleMount(); game.save(storage); }
        panel('inventory'); sync();
      }
    });
  } else if (type === 'character') {
    open(`${tabsHtml}<div class="eyebrow">HỒ SƠ NHÂN VẬT · CẤP ${p.level}</div><h2 id="profile-name"></h2><div class="character-sheet"><section class="hero-showcase"><div class="hero-halo"></div><canvas id="status-portrait" width="240" height="300" aria-label="Hình nhân vật với vũ khí đang trang bị"></canvas><span class="class-seal">✦ CẤP ${p.level} ✦</span><h3>${equippedWeapon(p).name}</h3><p>◈ ${goldLabel()} vàng · ${p.xp} / ${nextXp(p)} EXP</p></section><section><div class="vital-stats">${[['health', 'Sinh lực', `${Math.ceil(p.hp)} / ${maxHp(p)}`], ['attack', 'Tấn công', attackDamage(p)], ['defense', 'Phòng thủ', gearDefense(p) + attributeBonus(p, 'defense')], ['mana', 'Năng lượng', `${Math.floor(p.mp)} / ${maxMp(p)}`]].map(([key, name, value]) => `<div class="vital-card">${statIcon(key)}<div><small>${name}</small><b>${value}</b></div></div>`).join('')}</div><div id="allocation-slot"></div><details class="identity-settings"><summary>Đổi tên nhân vật</summary><label for="rename">Tên nhân vật</label><input id="rename" maxlength="20"><button class="primary" id="rename-button">Lưu tên</button></details></section></div>`);
    bindTabs();
    drawPortrait($('status-portrait'), renderer, p);
    const allocation = document.createElement('div');
    allocation.className = 'attribute-panel';
    const refresh = () => {
      allocation.innerHTML = `<p>Điểm chưa cộng: <b>${game.p.statPoints || 0}</b> · Mỗi cấp +10 điểm</p>`;
      for (const [key, label] of Object.entries(ATTRIBUTES)) {
        const row = document.createElement('div'); row.className = 'attribute-row';
        const text = document.createElement('span');
        text.innerHTML = statIcon(key);
        text.append(document.createTextNode(`${label}: ${attributeBonus(game.p, key)} điểm · +${['health', 'mana'].includes(key) ? 10 : 1}/điểm`));
        const button = document.createElement('button'); button.textContent = '+1'; button.disabled = !(game.p.statPoints > 0);
        button.onclick = async () => {
          button.disabled = true;
          if (network.managed) { try { await network.rpc('action', { action: 'allocate-stat', stat: key }); } catch (error) { toast(error.message); } }
          else { game.allocateStat(key); game.save(storage); }
          panel('character'); sync();
        };
        row.append(text, button); allocation.append(row);
      }
      const skillHead = document.createElement('p');
      skillHead.style.marginTop = '12px';
      skillHead.innerHTML = `Điểm kỹ năng chưa cộng: <b>${game.skillPoints()}</b> · Mỗi cấp +2 điểm`;
      allocation.append(skillHead);
      for (const [sid, sk] of Object.entries(SKILLS)) {
        const srow = document.createElement('div'); srow.className = 'attribute-row';
        const lv = game.p.skillLevels?.[sid] || 0;
        const stxt = document.createElement('span');
        stxt.textContent = `${sk.icon} ${sk.name} (Cấp ${lv} · +${lv * 12} sát thương)`;
        const sbtn = document.createElement('button'); sbtn.textContent = '+1'; sbtn.disabled = !(game.skillPoints() > 0);
        sbtn.onclick = async () => {
          sbtn.disabled = true;
          if (network.managed) { try { await network.rpc('action', { action: 'upgrade-skill', skill: sid }); } catch (err) { toast(err.message); } }
          else { game.upgradeSkill(sid); game.save(storage); }
          panel('character'); sync();
        };
        srow.append(stxt, sbtn); allocation.append(srow);
      }
    };
    refresh(); $('allocation-slot').append(allocation);
    $('profile-name').textContent = p.name;
    $('rename').value = p.name;
    $('rename-button').onclick = async () => {
      if (network.managed) {
        await network.request('name', {
          name: $('rename').value.trim()
        });
        close();
        return;
      }
      p.name = $('rename').value.trim().slice(0, 20) || 'Lữ khách';
      close();
      toast('Đã cập nhật tên hiệp sĩ.');
    };
  } else if (type === 'map') {
    const mw = 840, mh = Math.round(840 * WORLD.height / WORLD.width);
    open(`<div class="eyebrow">BẢN ĐỒ THẾ GIỚI</div><h2>Thung lũng Ánh Dương</h2><div class="map-viewport"><canvas id="large-map" width="${mw}" height="${mh}"></canvas></div><p>Kéo để di chuyển bản đồ. Dùng 2 ngón tay (hoặc cuộn chuột) để phóng to / thu nhỏ. Chấm vàng: bạn · Boss · NPC.</p><div class="auth-actions"><button class="primary" id="map-waypoints">✦ Điểm dịch chuyển (T)</button></div>`);
    $('map-waypoints').onclick = waypointPanel;
    const canvas = $('large-map'), c = canvas.getContext('2d');
    let zoom = 1, ox = 0, oy = 0;
    const pointers = new Map();
    let pinchStart = null;
    const clamp = () => {
      const maxX = Math.max(0, mw - mw / zoom), maxY = Math.max(0, mh - mh / zoom);
      ox = Math.max(0, Math.min(maxX, ox));
      oy = Math.max(0, Math.min(maxY, oy));
    };
    const draw = () => {
      clamp();
      c.save();
      c.clearRect(0, 0, mw, mh);
      c.scale(zoom, zoom);
      c.translate(-ox, -oy);
      c.drawImage(renderer.terrain, 0, 0, mw, mh);
      for (const n of NPCS) {
        c.fillStyle = '#f4d58c';
        c.fillRect(n.x / WORLD.width * mw - 2, n.y / WORLD.height * mh - 2, 4, 4);
      }
      for (const b of game.enemies.filter(e => e.boss && !e.dead)) {
        c.fillStyle = b.type === 'samurai' ? '#b388ff' : b.type === 'ogre' ? '#ffc36d' : '#ff7666';
        c.beginPath();
        c.arc(b.x / WORLD.width * mw, b.y / WORLD.height * mh, 5, 0, 7);
        c.fill();
      }
      c.fillStyle = '#fff3a1';
      c.strokeStyle = '#1b2b26';
      c.lineWidth = 2 / zoom;
      c.beginPath();
      c.arc(p.x / WORLD.width * mw, p.y / WORLD.height * mh, 5.5 / Math.sqrt(zoom), 0, 7);
      c.fill();
      c.stroke();
      c.restore();
    };
    const setZoom = (next, anchorX = mw / 2, anchorY = mh / 2) => {
      const prev = zoom;
      zoom = Math.max(1, Math.min(4.5, next));
      const wx = ox + anchorX / prev, wy = oy + anchorY / prev;
      ox = wx - anchorX / zoom;
      oy = wy - anchorY / zoom;
      draw();
    };
    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      const box = canvas.getBoundingClientRect();
      setZoom(zoom * (e.deltaY < 0 ? 1.2 : 1 / 1.2), (e.clientX - box.left) * mw / box.width, (e.clientY - box.top) * mh / box.height);
    }, { passive: false });
    canvas.addEventListener('pointerdown', e => {
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinchStart = { dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, zoom };
      }
    });
    canvas.addEventListener('pointermove', e => {
      if (!pointers.has(e.pointerId)) return;
      const prev = pointers.get(e.pointerId);
      const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const box = canvas.getBoundingClientRect();
      if (pointers.size === 2 && pinchStart) {
        const [a, b] = [...pointers.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        const midX = ((a.x + b.x) / 2 - box.left) * mw / box.width;
        const midY = ((a.y + b.y) / 2 - box.top) * mh / box.height;
        setZoom(pinchStart.zoom * (dist / pinchStart.dist), midX, midY);
      } else if (pointers.size === 1) {
        ox -= dx * (mw / box.width) / zoom;
        oy -= dy * (mh / box.height) / zoom;
        draw();
      }
    });
    const up = e => { pointers.delete(e.pointerId); if (pointers.size < 2) pinchStart = null; };
    for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(ev, up);
    draw();
  } else open(`<div class="eyebrow">CẨM NANG TÂN THỦ</div><h2>Chào mừng đến Aetheria</h2><p><b>Khóa mục tiêu:</b> Nhấp vào quái hoặc nhấn Tab để đổi mục tiêu; Esc để bỏ khóa. Chọn mục tiêu trước khi dùng kỹ năng tấn công. Riêng phím 8 — Vòng cưa hộ thể tự kích hoạt quanh người, không cần mục tiêu. Hỏa long và Thiên lôi nhắm vào quái đã khóa; các chiêu vòng tròn vẫn đánh quanh nhân vật, cần mục tiêu nằm trong tầm.</p><p><b>WASD / phím mũi tên</b> để di chuyển, hoặc nhấn vào mặt đất. Chuyển động bằng chuột đi theo đường thẳng; hãy tự đi vòng vật cản.</p><p><b>Space</b>: đánh bằng vũ khí đang cầm · <b>1</b>: Lốc kiếm (18 MP, hồi 5 giây) · <b>2</b>: lướt (10 MP, hồi 3 giây) · <b>Q</b>: bình máu · <b>E</b>: nói chuyện · <b>B</b>: túi đồ.</p><p><b>3 — Hỏa long</b>: bùng lửa phía trước, 16 MP / 4s.<br><b>4 — Khiên Năng Lượng</b>: 100 HP khiên trong 12 giây, tốn 25 MP, hồi chiêu 20 giây.<br><b>5 — Loạn Trảm</b>: chém các mục tiêu xung quanh, dùng khi cầm kiếm, 20 MP / hồi 6 giây.<br><b>6 — Tinh tú bộc phá</b>: nổ ánh sáng cầu vồng diện rộng, 40 MP / 16s.</p><p><b>7 — Ánh sáng của Đảng</b>: chiêu riêng của cặp búa liềm. Tỏa cột sáng đỏ–vàng rực rỡ, đánh mọi quái trong bán kính 16m (320 đơn vị), 30 MP / 12s. Chỉ hiện khi trang bị cặp búa liềm.</p><p><b>8 — Vòng cưa hộ thể</b>: 3 lưỡi cưa quay quanh người trong 6 giây, 28 MP / hồi 14 giây. Chỉ gây sát thương khi lưỡi cưa chạm quái, mỗi quái tối đa một lần/0,45 giây. Không cần khóa mục tiêu.</p><p>Các kỹ năng bùng nổ gây sát thương ngay khi kích hoạt. Hỏa long theo hướng mặt; các vòng phép đánh quanh người. MP tự hồi theo thời gian hoặc nghỉ miễn phí tại Orin.</p><p>Gặp Elara ở gần ngôi nhà mái đỏ, nhận nhiệm vụ rồi đi qua cầu sang phía đông. Hạ 5 Slime và trở về nhận thưởng. Mua kiếm ở Thợ rèn và AK ở người buôn vũ khí tại Thành Phố Ánh Dương. Nhấn B để xem điểm mạnh và trang bị vũ khí đã mua. Chỉ cầm 1 vũ khí cùng lúc; cặp búa liềm là 1 bộ. Giữ Space hoặc nút đánh để dùng máy cưa/AK liên tục. Cung và AK tự ngắm quái có đường bắn thông thoáng; thương đâm theo hướng mặt. Orin cũng bán bình máu và cho nghỉ miễn phí.</p><p>Tiến trình tự lưu trên trình duyệt sau mỗi 5 giây. Bản web tĩnh chơi đơn. Khi chạy bằng máy chủ Node.js đi kèm, game có phòng nhiều người chơi và trò chuyện phòng; đăng nhập để lưu nhân vật vào PostgreSQL online. Chơi khách chỉ lưu trong phiên. Khi mất mạng, client tự kết nối lại và không ghi đè nhân vật DB bằng bản chơi đơn.</p><button class="primary" id="guide-close">Bắt đầu khám phá</button>`);
  if ($('guide-close')) $('guide-close').onclick = close;
}
function updateLobbySession() {
  const button = $('lobby-login');
  button.disabled = checkingSession;
  const signedIn = network.account && network.phase !== 'signed-out';
  button.textContent = checkingSession ? 'Đang kiểm tra đăng nhập…' : signedIn ? 'Tiếp tục vào chơi →' : 'Vào chơi →';
  $('lobby-session').textContent = checkingSession ? 'Đang xác minh phiên đăng nhập…' : signedIn ? `Đã đăng nhập · ${network.account.username || game.p.name}` : network.phase === 'signed-out' ? 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' : network.managed && !network.sessionChecked ? 'Chưa kiểm tra được phiên đăng nhập. Nhấn Vào chơi để thử lại.' : '';
}
function sync() {
  updateLobbySession();
  const locked = game.combatTarget();
  $('target-card').hidden = !locked;
  if (locked) {
    $('target-name').textContent = locked.name || (locked.type === 'slime' ? 'Slime xanh' : locked.type === 'wolf' ? 'Sói rừng' : locked.type);
    $('target-health').textContent = `${Math.max(0, Math.ceil(locked.hp))} / ${locked.maxHp} HP · ${Math.round(Math.hypot(locked.x - game.p.x, locked.y - game.p.y) / 20)} m`;
  }
  updateRoomPanel();
  const sky = daylight(worldSeconds(game));
  $('day-icon').textContent = sky.night ? '☾' : '☀';
  $('day-label').textContent = `Ngày ${String(sky.day).padStart(2, '0')}`;
  $('day-detail').textContent = `${sky.label} · ${sky.countdown} đến ${sky.night ? 'ngày' : 'đêm'}`;
  $('world-day').classList.toggle('night', sky.night);
  $('save-status').textContent = network.persistence?.error ? 'Chưa lưu được lên DB · đang thử lại' : network.account ? 'Nhân vật được lưu trên DB online' : network.managed ? 'Chơi khách · chưa lưu lên DB' : 'Lưu trên trình duyệt';
  const p = game.p;
  const currentMap = mapAt(p);
  $('map-tabs').hidden = p.scene === 'home' || p.scene === 'arena' || !!p.duel;
  { let lb = $('duel-leave'); if (!lb) { lb = document.createElement('button'); lb.id = 'duel-leave'; lb.textContent = '🏳 Rời trận đấu'; lb.style.cssText = 'position:absolute;top:70px;left:50%;transform:translateX(-50%);z-index:20;padding:8px 14px;border-radius:6px;border:1px solid #c2b078;background:#3a1a1f;color:#ffe4a3;font-weight:700;cursor:pointer'; lb.hidden = true; lb.onclick = () => network.send('duel-leave'); ($('viewport') || document.body).appendChild(lb); } lb.hidden = !p.duel; }
  for (const tab of $('map-tabs').children) { const active = tab.dataset.map === currentMap.id; tab.classList.toggle('active', active); if (active) tab.setAttribute('aria-current', 'location'); else tab.removeAttribute('aria-current'); }
  $('utility-mount').hidden = !p.horse;
  const weapon = equippedWeapon(p);
  $('equipped-weapon').textContent = `${weapon.icon || '⚔'} ${weapon.name} · ${attackDamage(p)} sát thương · Tầm ${weapon.range}`;
  const attackButton = document.querySelector('[data-action="attack"]');
  attackButton.querySelector('small').textContent = weapon.auto ? 'Giữ để đánh' : 'Tấn công';
  attackButton.title = `${weapon.name} · ${weapon.strength}`;
  const sheet = renderer.npc2Sheet;
  const skinReady = !!wardrobeSkinImage(p.equippedGear?.skin)?.naturalWidth;
  const appearanceKey = JSON.stringify([!!(sheet?.complete && sheet.naturalWidth), isHeroSheetReady(), skinReady, weapon.id, p.equippedGear]);
  if (appearanceKey !== portraitKey) {
    renderer.drawHudPortrait($('hero-portrait'), p);
    portraitKey = appearanceKey;
  }
  document.querySelector('.map-card span').textContent = p.scene === 'home' ? (p.homeId === 'bar_side' ? 'QUÁN BAR' : p.homeId === 'street_bar' ? 'KHU PHỐ ĐÊM · QUÁN BAR' : p.homeId === 'prison_side' ? 'NHÀ TÙ TRUNG CỔ' : p.homeId === 'sewer_side' ? 'CỐNG NGẦM NHÀ TÙ' : p.homeId === 'colosseum_side' ? 'ĐẤU TRƯỜNG TRUNG CỔ' : p.homeId === 'jungle_side' ? 'AETHERIA · RỪNG RẬM NHIỆT ĐỚI' : p.homeId === 'japan_side' ? 'AETHERIA · THỊ TRẤN HOA ANH ĐÀO' : p.homeId === 'ninja_village' ? 'AETHERIA · LÀNG NINJA' : p.homeId === 'city_east' ? 'AETHERIA · KHU PHỐ ĐÔNG' : p.homeId === 'city_side' ? 'AETHERIA · THÀNH PHỐ TRUNG CỔ' : p.homeId === 'forrest_side' ? 'AETHERIA · KHU RỪNG SÓI' : p.homeId === 'village_side' ? 'AETHERIA · LÀNG ÁNH DƯƠNG' : p.homeId === 'mainhouse_inside' ? 'AETHERIA · TRONG NHÀ' : p.homeId === 'mainhouse' ? 'AETHERIA · NHÀ RỪNG' : p.homeId === 'backforrest' ? 'AETHERIA · KHU RỪNG SAU NHÀ' : p.homeId === 'backforrest_west' ? 'AETHERIA · ĐỀN RỒNG RỪNG TÂY' : p.homeId === 'cave_side' ? 'AETHERIA · HANG ĐỘNG NGẦM' : p.homeId === 'street' ? 'KHU PHỐ' : p.homeId === 'street_west' ? 'KHU PHỐ TÂY' : p.homeId === 'jjk_side' ? 'LĨNH VỰC CHÚ THUẬT · JJK' : p.homeId === 'roof' ? 'TẦNG THƯỢNG CHUNG CƯ' : p.homeId === 'hell_side' ? 'QUỶ GIỚI' : p.homeId === 'hall' ? 'HÀNH LANG CĂN HỘ' : p.homeId === 'modern' ? 'CĂN HỘ HIỆN ĐẠI' : p.homeId === 'yuna' ? 'NHÀ CỦA YUNA' : p.homeId === 'bar' ? 'QUÁN BAR' : p.homeId === 'prison' ? 'NHÀ TÙ' : p.homeId === 'dojo' ? 'VÕ ĐƯỜNG' : 'NHÀ CỦA BẠN') : p.scene === 'arena' || p.duel ? 'ĐẤU TRƯỜNG' : mapAt(p).name.toUpperCase();
  document.querySelector('.quest-float').hidden = p.scene === 'home';
  $('hero-name').textContent = p.name;
  $('level').textContent = $('level-bottom').textContent = p.level;
  $('hp-fill').style.width = `${Math.min(100, Math.max(0, p.hp / maxHp(p) * 100))}%`;
  $('hp-label').textContent = `${Math.ceil(p.hp)} / ${maxHp(p)}`;
  const shield = game.shield;
  $('shield-bar').hidden = !shield;
  if (shield) {
    $('shield-fill').style.width = `${100 * shield.hp / shield.maxHp}%`;
    $('shield-label').textContent = `Khiên ${Math.ceil(shield.hp)} / ${shield.maxHp} · ${Math.ceil(shield.remaining)}s`;
  }
  $('mp-fill').style.width = `${game.devCheats ? 100 : Math.min(100, Math.max(0, p.mp / maxMp(p) * 100))}%`;
  $('mp-label').textContent = game.devCheats ? '∞ MANA' : `${Math.floor(p.mp)} / ${maxMp(p)}`;
  $('gold').textContent = goldLabel();
  $('dev-status').hidden = !game.devCheats;
  $('mount-button').hidden = !p.horse;
  $('mount-button').textContent = p.mounted ? 'Xuống ngựa · H' : 'Lên ngựa · H';
  $('potions').textContent = p.potions;
  $('xp-fill').style.width = `${p.xp / nextXp(p) * 100}%`;
  $('xp-label').textContent = `${p.xp} / ${nextXp(p)} EXP`;
  const steps = [['Gặp trưởng làng Elara', p.quest > 0], [`Hạ Slime xanh (${Math.min(p.kills, 5)}/5)`, p.kills >= 5], ['Trở về nhận phần thưởng', p.quest >= 2]];
  $('quest-steps').innerHTML = steps.map(([t, done], i) => `<div class="quest-step ${done ? 'done' : i === 0 && p.quest === 0 || i === 1 && p.quest === 1 || i === 2 && p.kills >= 5 ? 'active' : ''}"><span>${done ? '✓' : '◇'}</span>${t}</div>`).join('');
  const objective = p.quest === 0 ? 'Gặp trưởng làng Elara' : p.quest === 1 && p.kills < 5 ? `Hạ Slime xanh · ${p.kills}/5` : p.quest === 1 ? 'Trở về gặp Elara' : 'Tự do khám phá thung lũng';
  $('objective').textContent = objective;
  $('quest-button').textContent = p.quest >= 2 ? '✧ Đã hoàn thành' : p.quest === 1 && p.kills < 5 ? '⌖ Tìm Slime xanh' : '⌖ Tìm trưởng làng';
  for (const k of Object.keys(SKILLS)) {
    const el = $(`cool-${k}`);
    if (!el) continue;
    el.style.display = game.cool[k] > .05 ? 'flex' : 'none';
    el.textContent = Math.ceil(game.cool[k]);
    const button = el.closest('button');
    const noMana = !game.devCheats && SKILLS[k] && p.mp < SKILLS[k].mp;
    button.classList.toggle('no-mana', !!noMana);
    const wrongWeapon = (SKILLS[k].weaponKind && weapon.kind !== SKILLS[k].weaponKind) || (SKILLS[k]?.weapon && weapon.id !== SKILLS[k].weapon) || (SKILLS[k]?.skin && p.equippedGear?.skin !== SKILLS[k].skin);
    button.hidden = !!wrongWeapon;
    button.setAttribute('aria-disabled', String(!!noMana || !!wrongWeapon || game.cool[k] > .05));
  }
  const npc = game.nearestNPC();
  const waypoint = npc ? null : game.nearestWaypoint();
  const interaction = npc ? (npc.id === 'home-wardrobe' ? 'Mở tủ đồ' : (npc.portal || npc.id === COLOSSEUM_CHALLENGE.id) ? npc.name : npc.fighterId ? `Thách đấu ${npc.name}` : `Nói chuyện với ${npc.name}`) : waypoint ? `Mở điểm dịch chuyển · ${waypoint.name}` : '';
  const interacting = !!interaction && !game.combatTarget();
  primaryAttack.querySelector('.action-icon').textContent = interacting ? '?' : '⚔';
  primaryAttack.querySelector('small').textContent = interacting ? 'Tương tác' : equippedWeapon(p).auto ? 'Giữ để đánh' : 'Tấn công';
  primaryAttack.setAttribute('aria-label', interacting ? interaction : 'Tấn công');
  $('interact-hint').style.display = interaction ? 'block' : 'none';
  $('interact-hint').textContent = interaction ? `[E] ${interaction}` : '';
  $('interact-hint').style.pointerEvents = interaction ? 'auto' : 'none';
  $('interact-hint').style.cursor = interaction ? 'pointer' : '';
}
$('interact-hint').onclick = () => { if (game.nearestNPC() || game.nearestWaypoint()) game.interact(); };
function homeExitPoint() {
  if (game.p.homeId === 'modern') return MODERN_ROOM.exit;
  if (game.p.homeId === 'roof') return ROOF_ROOM.exit;
  if (game.p.homeId === 'street') return STREET_ROOM.elevator;
  if (game.p.homeId === 'prison_side') return PRISON_SIDE_ROOM.exit;
  if (game.p.homeId === 'colosseum_side') return COLOSSEUM_SIDE_ROOM.exit;
  if (game.p.homeId === 'hall') {
    return Math.abs(game.p.x - HALL_ROOM.elevator.x) <= Math.abs(game.p.x - HALL_ROOM.stairExit.x)
      ? HALL_ROOM.elevator
      : HALL_ROOM.stairExit;
  }
  return HOME.exit;
}
$('go-home').onclick = () => {
  const exit = homeExitPoint();
  const point = game.p.scene === 'home' ? exit : HOME.outside;
  const msg = game.p.scene === 'home'
    ? (game.p.homeId === 'hall' ? 'Đến thang máy hoặc lối thoát hiểm và nhấn E để ra ngoài.' : game.p.homeId === 'modern' ? 'Đến cửa và nhấn E để ra hành lang.' : 'Đến cửa và nhấn E để ra ngoài.')
    : 'Đang về nhà. Đến cửa và nhấn E để vào.';
  navigate(point.x, point.y, msg);
};
function navigate(x, y, message) {
  const exit = homeExitPoint();
  const allowedHomeNav = game.p.homeId === 'hall'
    ? [HALL_ROOM.elevator, HALL_ROOM.stairExit, HALL_ROOM.stairLanding, HALL_ROOM.apartmentDoor].some(pt => pt.x === x && pt.y === y)
    : game.p.homeId === 'roof'
      ? [ROOF_ROOM.exit, ROOF_ROOM.stairExit].some(pt => pt.x === x && pt.y === y)
      : (x === exit.x && y === exit.y);
  if (game.p.scene === 'home' && !allowedHomeNav) { toast('Ra khỏi nhà trước khi đi đến địa điểm khác.'); return; }
  if (activeScreen !== 'world') showScreen('world');
  closeIfOpen();
  game.target = {
    x,
    y
  };
  toast(message);
}
function closeIfOpen() {
  if (modal.open) close();
}
document.querySelectorAll('[data-panel]').forEach(b => b.onclick = () => panel(b.dataset.panel));
document.querySelectorAll('[data-action]').forEach(b => b.onclick = () => {
  game.action(b.dataset.action);
  sync();
});
$('quest-button').onclick = () => {
  if (game.p.quest === 1 && game.p.kills < 5) navigate(1020, 520, 'Đi qua cầu gỗ để đến khu Slime.'); else navigate(420, 480, 'Hãy đến gần Elara rồi nhấn E.');
};
$('pet-shop').onclick = () => navigate(680, 740, 'Đến cửa hàng thú cưng ở góc đông nam làng.');
$('village').onclick = () => navigate(460, 510, 'Đang hướng về làng Ánh Dương.');
$('ogre-camp').onclick = () => navigate(OGRE_CAMP.approach.x, OGRE_CAMP.approach.y, 'Ogre canh cổng Địa Ngục ở phía tây Rừng Tây.');
$('forest').onclick = () => navigate(1020, 520, 'Khu rừng nằm bên kia cầu gỗ.');
$('map-button').onclick = () => panel('map');
document.querySelector('.map-card').onclick = () => panel('map');
$('sound').onclick = () => {
  sound = !sound;
  $('sound').textContent = sound ? '♫' : '♪';
  $('sound').setAttribute('aria-label', sound ? 'Tắt âm thanh' : 'Bật âm thanh');
  toast(sound ? 'Đã bật âm thanh chiến đấu.' : 'Đã tắt âm thanh.');
  tone();
};
function playerPanel(other) {
  open(`<div class="eyebrow">NGƯỜI CHƠI TRỰC TUYẾN</div><h2 id="other-name"></h2><p>Cấp ${other.level || 1} · Vũ khí: ${WEAPONS[other.weapon]?.name || 'Kiếm'}</p><p id="player-action-msg" role="status"></p><div class="auth-actions"><button class="primary" id="btn-add-friend">${other.username ? 'Kết bạn' : 'Kết bạn (Cần tài khoản)'}</button><button class="primary" id="btn-duel">⚔ Thách đấu</button></div>`);
  $('other-name').textContent = other.name;
  const friendBtn = $('btn-add-friend');
  if (!other.username || !network.account) friendBtn.disabled = !other.username;
  friendBtn.onclick = async () => {
    if (!network.account) return ($('player-action-msg').textContent = 'Hãy đăng nhập tài khoản để kết bạn.');
    try {
      const res = await network.http('friends/request', { username: other.username });
      $('player-action-msg').textContent = res.status === 'accepted' ? `Đã trở thành bạn bè với ${res.username}.` : `Đã gửi lời mời kết bạn tới ${res.username}.`;
    } catch (err) { $('player-action-msg').textContent = err.message; }
  };
  $('btn-duel').onclick = async () => {
    await network.send('duel-invite', { targetId: other.id });
    close();
  };
}
$('game').addEventListener('pointerdown', e => {
  if (game.paused) return;
  const point = renderer.screenToWorld(e.clientX, e.clientY);
  const other = (game.others || []).filter(o => (o.scene || 'world') === (game.p.scene || 'world') && Math.hypot(o.x - point.x, o.y - 20 - point.y) < 30)
    .sort((a, b) => Math.hypot(a.x - point.x, a.y - 20 - point.y) - Math.hypot(b.x - point.x, b.y - 20 - point.y))[0];
  if (other && network.online) { playerPanel(other); return; }
  const enemy = game.enemies.filter(enemy => !enemy.dead && enemy.hp > 0 && Math.hypot(enemy.x - point.x, enemy.y - 18 - point.y) < (enemy.boss ? 65 : 32))
    .sort((a, b) => Math.hypot(a.x - point.x, a.y - 18 - point.y) - Math.hypot(b.x - point.x, b.y - 18 - point.y))[0];
  if (enemy) { game.selectTarget(enemy.id); sync(); return; }
  game.target = point;
});
window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.open && modal.classList.contains('npc-drawer')) { close(); return; }
  if (e.key === 'Escape' && (!$('utility-menu').hidden || !$('chat-drawer').hidden)) {
    $('utility-menu').hidden = true; $('chat-drawer').hidden = true;
    $('utility-toggle').setAttribute('aria-expanded', 'false'); $('chat-input').blur(); return;
  }
  if (e.key === 'Tab' && activeScreen === 'world' && !e.target.matches('input,textarea,select,[contenteditable="true"]')) {
    e.preventDefault();
    if (!e.repeat) {
      if (modal.open) close();
      else panel('inventory');
    }
    return;
  }
  if (e.target.matches('input,textarea,select,[contenteditable="true"]') || game.paused) return;
  const k = controlKey(e);
  if (k === 'escape') { game.selectTarget(null); sync(); return; }
  if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
  pressControl(game, k);
  if (e.shiftKey) game.keys.add('shift');
  if (MOVEMENT_KEYS.has(k)) { e.preventDefault(); if (network.online) network.tick(); }
  if (e.repeat) return;
  if (k === ' ') game.action('attack');
  for (const [id, skill] of Object.entries(SKILLS)) if (k === skill.key) game.action(id);
  if (k === 'h') { if (network.managed) network.send('mount'); else { game.toggleMount(); game.save(storage); } sync(); }
  if (k === '2') game.action('dash');
  if (k === 'q') game.action('potion');
  if (k === 'r') game.action('mana');
  if (k === 'e') game.interact();
  if (k === 'b') panel('inventory');
  if (k === 'm') panel('map');
  if (k === 't') waypointPanel();
});
window.addEventListener('keyup', e => { const k = controlKey(e); game.keys.delete(k); if (!e.shiftKey) game.keys.delete('shift'); if (network.online && MOVEMENT_KEYS.has(k)) network.tick(); });
window.addEventListener('blur', () => { game.keys.clear(); heldAttack = false; });
document.addEventListener('visibilitychange', () => {
  game.keys.clear(); heldAttack = false;
  if (document.hidden) game.save(storage);
});
const stick = $('joystick'), knob = $('joystick-knob');
let stickPointer = null;
function resetStick() { stickPointer = null; game.analog = null; knob.style.transform = ''; if (network.online) network.tick(); }
function moveStick(e) {
  if (e.pointerId !== stickPointer) return;
  const r = stick.getBoundingClientRect(), radius = r.width / 2 - 22;
  let x = (e.clientX - r.left - r.width / 2) / radius, y = (e.clientY - r.top - r.height / 2) / radius;
  const n = Math.hypot(x, y); if (n > 1) { x /= n; y /= n; }
  game.analog = n < .12 ? null : { x, y }; game.target = null;
  knob.style.transform = `translate(${x * radius}px,${y * radius}px)`;
  if (network.online) network.tick();
}
stick.onpointerdown = e => { if (game.paused || stickPointer !== null) return; e.preventDefault(); stickPointer = e.pointerId; stick.setPointerCapture(e.pointerId); moveStick(e); };
stick.onpointermove = moveStick;
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) stick.addEventListener(event, e => { if (e.pointerId === stickPointer) resetStick(); });
window.addEventListener('blur', resetStick);
document.addEventListener('visibilitychange', resetStick);
for (const button of [document.querySelector('[data-action="attack"]'), $('touch-attack')]) {
  button.addEventListener('pointerdown', event => {
    if (game.nearestNPC() && !game.combatTarget()) return;
    heldAttack = true; button.setPointerCapture(event.pointerId);
    if (equippedWeapon(game.p).auto) game.action('attack');
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(type, () => { heldAttack = false; });
}
$('touch-attack').onclick = () => {
  const npc = game.nearestNPC();
  if (!game.combatTarget() && (npc || game.nearestWaypoint())) game.interact(); else game.action('attack');
};
$('chat-form').onsubmit = e => {
  e.preventDefault();
  const t = $('chat-input').value.trim();
  if (t) {
    if (network.online) network.request('chat', {
      text: t
    }).catch(() => toast('Vui lòng đợi trước khi gửi tin tiếp.')); else log(`${game.p.name}: ${t}`);
  }
  $('chat-input').value = '';
  $('chat-input').blur();
};
document.querySelectorAll('[data-chat]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-chat]').forEach(a => a.classList.toggle('active', a === b));
  if (b.dataset.chat === 'local') toast(network.online ? 'Tin nhắn được gửi tới người chơi trong phòng.' : 'Lời nhắn chỉ hiển thị trên thiết bị này. Chưa kết nối máy chủ.');
});
log('Chào mừng đến Aetheria. Hành trình của bạn bắt đầu!');
log('Hệ thống: Gặp Elara để nhận nhiệm vụ đầu tiên.');
sync();
let last = performance.now(),
  ui = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  try {
    if (!game.paused && equippedWeapon(game.p).auto && (heldAttack || game.keys.has(' ')) && now >= nextAutoAttack) game.action('attack');
    if (!network.managed || (isSideView(game.p) && !game.p.duel)) game.update(dt, true, !network.managed);
    if (activeScreen === 'world') renderer.render((isSideView(game.p) && !game.p.duel) ? game : network.renderState());
    ui += dt;
    if (ui > .1) {
      sync();
      ui = 0;
    }
  } catch (err) {
    console.error('Frame error:', err);
  }
}
requestAnimationFrame(frame);
setInterval(() => game.save(storage), 5000);
window.addEventListener('pagehide', () => game.save(storage));

document.querySelectorAll('[data-screen]').forEach(b => b.onclick = () => showScreen(b.dataset.screen));
document.querySelectorAll('[data-profile]').forEach(b => b.onclick = () => panel(b.dataset.profile));
$('lobby-login').onclick = async () => {
  if (checkingSession) return;
  if (network.managed && !network.sessionChecked && network.phase !== 'signed-out') {
    checkingSession = true; updateLobbySession();
    try { await network.join(); } catch { toast('Chưa xác minh được phiên đăng nhập. Hãy kiểm tra kết nối rồi thử lại.'); return; }
    finally { checkingSession = false; updateLobbySession(); }
  }
  if (network.account && network.phase !== 'signed-out') chooseRoom();
  else accountPanel();
};
$('lobby-guest').onclick = () => chooseRoom();
$('lobby-room').onclick = roomPanel;
document.querySelector('.quest-dropdown-body').append(document.querySelector('.quest-card'));
$('lobby-info').append(document.querySelector('aside'));
$('map-tabs').innerHTML = MAPS.map(m => `<span data-map="${m.id}">${m.name}</span>`).join('');
showScreen('lobby');
