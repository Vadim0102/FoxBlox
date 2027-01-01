// ==UserScript==
// @name            FoxBlox
// @name:ru         FoxBlox
// @namespace       https://github.com/Vadim0102/FoxBlox
// @version         6.1.0
// @description     Roblox redesign: rich game cards, shelves, bookmarks, friends widget and themes
// @description:ru  Редизайн Roblox: информативные карточки, полки, закладки, виджет друзей и темы
// @description:zh  Roblox 界面改版：信息卡片、游戏分栏、书签、好友组件和主题
// @description:es  Rediseño de Roblox: fichas detalladas, filas, marcadores, amigos y temas
// @description:pt  Redesign do Roblox: cartões detalhados, fileiras, marcadores, amigos e temas
// @author          Vadim0102
// @license         Apache-2.0
// @homepageURL     https://github.com/Vadim0102/FoxBlox
// @supportURL      https://github.com/Vadim0102/FoxBlox/issues
// @updateURL       https://raw.githubusercontent.com/Vadim0102/FoxBlox/main/foxblox.user.js
// @downloadURL     https://raw.githubusercontent.com/Vadim0102/FoxBlox/main/foxblox.user.js
// @match           https://www.roblox.com/*
// @noframes
// @run-at          document-start
// @grant           GM_getValue
// @grant           GM_setValue
// @grant           GM_registerMenuCommand
// @grant           GM_addValueChangeListener
// @grant           unsafeWindow
// ==/UserScript==

(function () {
  'use strict';

  /* ═════════ Settings and data ═════════ */
  const SECTION_KEYS = ['continue', 'now', 'favorites', 'bookmarks', 'recommended', 'standout', 'sponsor'];
  const MENU_ITEMS = [
    ['Roblox Plus', '/plus'], ['Messages', '/my/messages/#!/inbox'], ['Avatar', '/my/avatar'],
    ['Inventory', '/users/inventory'], ['Trade', '/trades'], ['Communities', '/communities'],
    ['Newsroom', 'https://blog.roblox.com/'], ['Official Store', ''], ['Buy Gift Cards', '/giftcards-us'],
  ];
  const DEFAULTS = {
    centerSearch: true, showUsername: true, robuxByProfile: true, logoMenu: true, menuHidden: [],
    hideSidebar: true, hideChat: true, hideAccountBanner: false,
    order: [...SECTION_KEYS], off: [],
    shelfShape: 'square', shelfSize: 160, gridShape: 'wide', gridSize: 230, gap: 16, radius: 8,
    statPlaying: true, statRating: true, statVotes: true, statVisits: true,
    cleanTitles: 'tags', titleLines: 2, friendsOnCards: true, wheelScroll: false,
    popup: true, popupDelay: 220, popupWidth: 660, popupDesc: true, fullDateAfter: 730,
    theme: 'auto', cBg: '#111216', cSoft: '#272a31', cText: '#f4f5f6', cMute: '#a9adb6',
    fontSize: 14, systemFont: false, animations: true, hideFooter: false, maxWidth: 0, customCss: '',
    hideCharts: false, hideMarket: false, hideCreate: false, hideRobuxLink: false, hideBell: false, hideRobux: false,
    sidebarAll: true, badges: true, popupAll: true, gameButtons: true, styleRpo: true, searchKey: true, notify: true, dockAll: true, otherCards: 'home', gamePanel: true, hideUntilReady: true,
    cacheMin: 60, trackTime: true, updatedDays: 3, friendPopup: true, friendIcons: true, ownAccent: false, cardStyle: 'flat',
    btn: {},
    accent: '#335fff', tags: '', lists: null, lang: 'auto', checkVotes: true, marksPos: 'below', markPlayedOn: true, markFavOn: true, markLikedOn: true, markDislikedOn: true, gamePrivate: true,
    dock: true, dockSide: 'right', messagesBtn: true, keepPins: true, showOfflinePins: true,
    showOffline: true, contextMenu: true, refreshSec: 30,
  };
  const read = (k, d) => GM_getValue(k, d);
  const write = (k, v) => GM_setValue(k, v);
  const saved = read('cfg', {});
  const cfg = Object.assign(structuredClone(DEFAULTS), saved);
  if (saved.wideShelves) cfg.shelfShape = 'wide';
  delete cfg.wideShelves;
  /* ═════════ Localization: English strings are the keys ═════════ */
  const I18N = {
    ru: {"Bookmarks": "Закладки", "Random game": "Случайная игра", "Join (friend list)": "Войти (в списке друзей)", "Play (in card)": "Играть (в карточке)", "Card icon buttons": "Значки в карточке", "Filters and lists": "Фильтры и списки", "Private server": "Приватный сервер", "network": "сеть", "Roblox opens this item only from the sidebar. Turn the sidebar on in settings.": "Этот пункт Roblox открывает только из боковой панели. Включите её в настройках.", "Playing now": "Играют сейчас", "Approval and number of ratings": "Одобрение и число оценок", "{n} visits": "{n} визитов", "Updated": "Обновлена", "Note": "Заметка", "Game": "Игра", "{name} is playing": "{name} играет", "New list": "Новый список", "New list, press Enter to create": "Новый список, Enter для создания", "Games are still loading, try again in a few seconds.": "Игры ещё загружаются, попробуйте через пару секунд.", "Launching: {name}": "Запускаю: {name}", "Game name": "Название игры", "Filter by name": "Фильтр по названию", "Genre": "Жанр", "Any genre": "Любой жанр", "Rating": "Рейтинг", "Any rating": "Любой рейтинг", "{n}% and up": "{n}% и выше", "Players online": "Онлайн", "Any player count": "Любой онлайн", "{n}+": "от {n}", "Last update": "Обновление", "Updated any time": "Обновлялась когда угодно", "past week": "за неделю", "past month": "за месяц", "past 6 months": "за полгода", "Show more": "Показать ещё", "All": "Все", "Nothing matches these filters. Relax one of them.": "Под эти фильтры ничего не подходит. Ослабьте один из них.", "Could not load favorites. Reload the page.": "Не удалось загрузить избранное. Обновите страницу.", "This list has no games yet.": "В этой папке пока нет игр.", "Join friend": "К другу", "Play": "Играть", "Favorites": "Избранное", "Bookmark": "Закладка", "Not interested": "Не интересно", "Creator": "Автор", "Server": "Сервер", "up to {n} players": "до {n} игроков", "Created": "Создана", "You played": "Вы играли", "Friends here": "Друзья здесь", "Playtime": "Наиграно", "Note about this game": "Заметка об игре", "The description did not load.": "Описание не загрузилось.", "No description.": "Без описания.", "Remove from Favorites": "Убрать из Favorites", "Add to Favorites": "Добавить в Favorites", "Favorites are unavailable": "Избранное недоступно", "Roblox did not accept the favorite change. Try again later.": "Roblox не принял изменение избранного. Попробуйте позже.", "Remove bookmark": "Убрать из закладок", "Add bookmark": "Добавить в закладки", "Game hidden. You can restore it in settings.": "Игра скрыта. Вернуть её можно в настройках.", "Loading…": "Загрузка…", "Create on the game page": "Создать на странице игры", "Bookmarked": "В закладках", "Bookmark it": "В закладки", "Hidden from recommendations": "Скрыта из рекомендаций", "Join {name}": "Войти к {name}", "Liked": "Лайкнуто", "Ratings": "Оценок", "Visits": "Визиты", "In favorites": "В избранном", "Your playtime": "Вы наиграли", "Pinned friends": "Закреплённые друзья", "Friends": "Друзья", "Settings": "Настройки", "Find a friend": "Найти друга", "Note, press Enter to save": "Заметка, Enter чтобы сохранить", "In game": "В игре", "friends here: {n}": "друзей здесь: {n}", "In Studio": "В Studio", "Online": "В сети", "Offline": "Не в сети", "Note about this friend": "Заметка о друге", "Pin or unpin": "Закрепить или открепить", "Join": "Войти", "Roblox did not return the friend list. Retrying in 20 seconds.": "Roblox не отдал список друзей. Повторю через 20 секунд.", "No one found": "Никого не найдено", "{name} is playing: {game}": "{name} играет: {game}", "{name} is online": "{name} в сети", "a game": "игра", "Square": "Квадрат", "Theme": "Тема", "Same as Roblox": "Как в Roblox", "Dark": "Тёмная", "Black (OLED)": "Чёрная (OLED)", "Violet": "Фиолетовая", "Light": "Светлая", "Forest": "Лес", "Rose": "Розовая", "Custom": "Своя", "Override the theme accent with mine": "Свой акцент поверх акцента темы", "Accent": "Акцент", "Card style": "Стиль карточек", "Flat": "Плоские", "Panel": "Подложка", "Outline": "Рамка", "Lift on hover": "Приподнимаются", "Hide the stock home page until the new one is ready": "Не показывать родную главную, пока грузится новая", "Custom theme: background": "Своя тема: фон", "Custom theme: surfaces": "Своя тема: поверхности", "Custom theme: text": "Своя тема: текст", "Custom theme: secondary text": "Своя тема: вторичный текст", "Text size, px": "Размер текста, px", "System font": "Системный шрифт", "Animations": "Анимации", "Style Play Overlay buttons to match": "Кнопки Play Overlay в этом же стиле", "Other pages": "Другие страницы", "Hide the sidebar everywhere": "Убирать боковую панель везде", "Friends widget everywhere": "Виджет друзей везде", "Hover cards everywhere": "Раскрытие карточек везде", "Panel on the game page": "Панель на странице игры", "Private server button next to Play": "Кнопка приватного сервера у кнопки запуска", "Roblox cards on other pages": "Карточки Roblox на других страницах", "Same as home": "Как на главной", "Badge on thumbnail": "Метка поверх превью", "Leave as is": "Не менять", "Convenience": "Удобства", "Ctrl+K focuses Roblox search": "Ctrl+K открывает поиск Roblox", "Game card when hovering a friend": "Карточка игры при наведении на друга", "Game icon in the friend list": "Значок игры в списке друзей", "Track playtime": "Считать наигранное время", "“Updated” badge, days": "Метка «Обновлена», дней", "Game cache, minutes": "Кэш игр, минут", "Notify when a pinned friend comes online or switches games": "Сообщать, когда закреплённый друг зашёл или сменил игру", "Header": "Шапка", "Centered search, sections on the left": "Поиск по центру, разделы слева", "@username under display name": "@юзернейм под ником", "Robux right after profile": "Robux сразу после профиля", "Menu on logo hover": "Меню при наведении на логотип", "Hide Charts": "Скрыть Charts", "Hide Marketplace": "Скрыть Marketplace", "Hide Create": "Скрыть Create", "Hide the Robux link": "Скрыть раздел Robux", "Hide notifications": "Скрыть уведомления", "Hide balance": "Скрыть баланс", "Page": "Страница", "Hide the sidebar": "Убрать боковую панель", "Hide Roblox chat": "Скрыть чат Roblox", "Hide the “Set up your account” banner": "Скрыть плашку «Set up your account»", "Hide the footer": "Скрыть подвал", "Home width, px (0 = full)": "Ширина главной, px (0 — вся)", "Custom CSS": "Свой CSS", "Cards": "Карточки", "Shape on shelves": "Форма на полках", "Size on shelves, px": "Размер на полках, px", "Shape in Recommended": "Форма в Recommended", "Minimum width in Recommended, px": "Минимальная ширина в Recommended, px", "Gap between games, px": "Отступ между играми, px", "Corner radius, px": "Скругление, px", "Clean up titles": "Чистить названия", "Remove emoji and [tags]": "Убрать эмодзи и [теги]", "Emoji only": "Только эмодзи", "Title lines": "Строк в названии", "Show player count": "Показывать онлайн", "Show rating": "Показывать рейтинг", "Show number of ratings": "Показывать число оценок", "Show visits": "Показывать визиты", "Friend avatars on games": "Аватары друзей на играх", "Scroll shelves with the mouse wheel": "Листать полки колесом мыши", "Hover card": "Всплывающая карточка", "Open on hover": "Раскрывать при наведении", "Delay, ms": "Задержка, мс", "Width, px": "Ширина, px", "Show description": "Показывать описание", "Exact date when older than, days": "Точная дата для старше, дней", "Friends widget (settings are also in the Violentmonkey menu)": "Виджет друзей (настройки есть и в меню Violentmonkey)", "Corner": "Угол", "Right": "Правый", "Left": "Левый", "Messages button": "Кнопка Messages", "Join button": "Кнопка «Войти»", "Show offline friends": "Показывать тех, кто не в сети", "Keep pinned friends on screen": "Держать закреплённых на экране", "Pinned friends when offline": "Закреплённые не в сети", "Refresh statuses, seconds": "Обновлять статусы, сек", "Lists, comma separated": "Списки через запятую", "Close": "Закрыть", "Reset to defaults": "Вернуть по умолчанию", "Sections and order": "Блоки и порядок", "Move up": "Выше", "Move down": "Ниже", "Individual buttons": "Кнопки по отдельности", "style": "вид", "Outline style": "Контур", "Contrast": "Контрастная", "Own colors": "Свои цвета", "Background (for own colors)": "Фон (для своих цветов)", "Text (for own colors)": "Текст (для своих цветов)", "radius": "скругление", "height": "высота", "Logo menu items": "Пункты меню логотипа", "Counted while at least one Roblox tab is open.": "Считается, пока открыта хотя бы одна вкладка Roblox.", "Hidden games": "Скрытые игры", "Restore": "Вернуть", "Nothing is hidden yet.": "Пока ничего не скрыто.", "Export and import": "Перенос настроек", "Settings as JSON": "Настройки в JSON", "Press Export, or paste previously saved text here": "Нажмите «Выгрузить» или вставьте сюда ранее сохранённый текст", "Export": "Выгрузить", "Import": "Загрузить", "Settings imported.": "Настройки загружены.", "This does not look like exported settings. Paste the whole text.": "Это не похоже на выгрузку настроек. Вставьте текст целиком.", "FoxBlox settings": "Настройки Roblox Redesign", "Play later, With friends, Top": "Поиграть потом, С друзьями, Топ", "Another one": "Ещё одну", "Joining a private server…": "Подключаюсь к приватному серверу…", "Created a free private server, joining…": "Создан бесплатный приватный сервер, подключаюсь…", "A free private server can’t be created here. Open the Servers tab.": "Бесплатный приватный сервер здесь создать нельзя. Откройте вкладку Servers.", "Private server button (game page)": "Кнопка приватного сервера (страница игры)", "Join a private server or create a free one": "Войти в приватный сервер или создать бесплатный", "Language (reloads the page)": "Язык (страница перезагрузится)", "Auto (browser)": "Авто (по браузеру)", "Continue": "Продолжить", "Recommended For You": "Рекомендации", "Standout Games": "Особые игры", "Roblox Sponsored": "Реклама Roblox", "Messages": "Сообщения", "About": "О игре", "Lists and note": "Списки и заметка", "Added to bookmarks": "Добавлено в закладки", "Removed from bookmarks": "Убрано из закладок", "Added to Favorites": "Добавлено в Favorites", "Removed from Favorites": "Убрано из Favorites", "Added to “{name}”": "Добавлено в «{name}»", "Removed from “{name}”": "Убрано из «{name}»", "Undo": "Отменить", "Open profile": "Открыть профиль", "Join game": "Войти в игру", "Edit note": "Заметка", "Pin": "Закрепить", "Unpin": "Открепить", "Copy link": "Копировать ссылку", "Link copied": "Ссылка скопирована", "Open in new tab": "Открыть в новой вкладке", "Right-click for actions": "Правая кнопка — действия", "Own right-click menu on games and friends": "Своё меню по правой кнопке на играх и друзьях", "Played": "Сыграно", "Favorite": "В избранном", "Disliked": "Дизлайкнуто", "Has a note": "Есть заметка", "Hide:": "Скрыть:", "Badges": "Достижения", "Earned": "Получено", "This game has no badges.": "В этой игре нет достижений.", "Badges did not load.": "Достижения не загрузились.", "Back": "Назад", "Sort": "Сортировка", "Default order": "Как есть", "Open full page": "Открыть на всю страницу", "Private servers are disabled in this game.": "В этой игре приватные серверы отключены.", "This private server costs {n} Robux. Nothing was bought.": "Приватный сервер платный: {n} Robux. Ничего не куплено.", "Could not create a private server: {reason}": "Не удалось создать приватный сервер: {reason}", "Servers": "Серверы", "General": "Общие", "Appearance": "Оформление", "Lists": "Списки", "Data": "Данные", "Log": "Логи", "Rename": "Переименовать", "Delete": "Удалить", "Add": "Добавить", "Your lists": "Ваши списки", "games: {n}": "игр: {n}", "Copy": "Копировать", "Clear": "Очистить", "Copied": "Скопировано", "User ids, names and access codes are masked.": "ID, имена и коды доступа скрыты.", "Marks on cards": "Метки на карточках", "Position of marks": "Где показывать метки", "Under the picture": "Под картинкой", "On the picture": "На картинке", "Check likes and dislikes": "Проверять лайки и дизлайки", "Like": "Лайк", "Dislike": "Дизлайк", "Friends are playing": "Друзья играют", "Roblox did not accept the vote: {reason}": "Roblox не принял оценку: {reason}", "Badges did not load. Try again in a minute.": "Достижения не загрузились. Попробуйте через минуту."},
    zh: {"Bookmarks": "收藏夹", "Random game": "随机游戏", "Join (friend list)": "加入（好友列表）", "Play (in card)": "开始（卡片内）", "Card icon buttons": "卡片图标按钮", "Filters and lists": "筛选与列表", "Private server": "私人服务器", "network": "网络", "Roblox opens this item only from the sidebar. Turn the sidebar on in settings.": "Roblox 只能从侧边栏打开此项。请在设置中启用侧边栏。", "Playing now": "当前在玩", "Approval and number of ratings": "好评率与评价数", "{n} visits": "{n} 次访问", "Updated": "已更新", "Note": "备注", "Game": "游戏", "{name} is playing": "{name} 正在玩", "New list": "新建列表", "New list, press Enter to create": "新列表，按回车创建", "Games are still loading, try again in a few seconds.": "游戏仍在加载，请稍后再试。", "Launching: {name}": "正在启动：{name}", "Game name": "游戏名称", "Filter by name": "按名称筛选", "Genre": "类型", "Any genre": "所有类型", "Rating": "评分", "Any rating": "任意评分", "{n}% and up": "{n}% 以上", "Players online": "在线人数", "Any player count": "任意在线人数", "{n}+": "{n}+", "Last update": "更新时间", "Updated any time": "不限更新时间", "past week": "最近一周", "past month": "最近一个月", "past 6 months": "最近半年", "Show more": "显示更多", "All": "全部", "Nothing matches these filters. Relax one of them.": "没有符合筛选条件的游戏，请放宽某个条件。", "Could not load favorites. Reload the page.": "无法加载收藏，请刷新页面。", "This list has no games yet.": "此列表还没有游戏。", "Join friend": "加入好友", "Play": "开始游戏", "Favorites": "收藏", "Bookmark": "书签", "Not interested": "不感兴趣", "Creator": "作者", "Server": "服务器", "up to {n} players": "最多 {n} 名玩家", "Created": "创建于", "You played": "上次游玩", "Friends here": "在玩的好友", "Playtime": "游玩时长", "Note about this game": "游戏备注", "The description did not load.": "描述加载失败。", "No description.": "暂无描述。", "Remove from Favorites": "从收藏中移除", "Add to Favorites": "添加到收藏", "Favorites are unavailable": "收藏功能不可用", "Roblox did not accept the favorite change. Try again later.": "Roblox 未接受收藏更改，请稍后再试。", "Remove bookmark": "移除书签", "Add bookmark": "添加书签", "Game hidden. You can restore it in settings.": "游戏已隐藏，可在设置中恢复。", "Loading…": "加载中…", "Create on the game page": "在游戏页面创建", "Bookmarked": "已加书签", "Bookmark it": "加入书签", "Hidden from recommendations": "已从推荐中隐藏", "Join {name}": "加入 {name}", "Liked": "已点赞", "Ratings": "评价数", "Visits": "访问量", "In favorites": "收藏数", "Your playtime": "你的游玩时长", "Pinned friends": "置顶好友", "Friends": "好友", "Settings": "设置", "Find a friend": "查找好友", "Note, press Enter to save": "备注，按回车保存", "In game": "游戏中", "friends here: {n}": "好友数：{n}", "In Studio": "在 Studio 中", "Online": "在线", "Offline": "离线", "Note about this friend": "好友备注", "Pin or unpin": "置顶或取消置顶", "Join": "加入", "Roblox did not return the friend list. Retrying in 20 seconds.": "Roblox 未返回好友列表，20 秒后重试。", "No one found": "未找到任何人", "{name} is playing: {game}": "{name} 正在玩：{game}", "{name} is online": "{name} 上线了", "a game": "游戏", "Square": "方形", "Theme": "主题", "Same as Roblox": "跟随 Roblox", "Dark": "深色", "Black (OLED)": "纯黑 (OLED)", "Violet": "紫色", "Light": "浅色", "Forest": "森林", "Rose": "玫瑰", "Custom": "自定义", "Override the theme accent with mine": "用自定义强调色覆盖主题色", "Accent": "强调色", "Card style": "卡片样式", "Flat": "扁平", "Panel": "底板", "Outline": "描边", "Lift on hover": "悬停抬起", "Hide the stock home page until the new one is ready": "新首页就绪前隐藏原首页", "Custom theme: background": "自定义主题：背景", "Custom theme: surfaces": "自定义主题：面板", "Custom theme: text": "自定义主题：文字", "Custom theme: secondary text": "自定义主题：次要文字", "Text size, px": "字号（px）", "System font": "系统字体", "Animations": "动画", "Style Play Overlay buttons to match": "让 Play Overlay 按钮样式一致", "Other pages": "其他页面", "Hide the sidebar everywhere": "所有页面隐藏侧边栏", "Friends widget everywhere": "所有页面显示好友组件", "Hover cards everywhere": "所有页面启用悬停卡片", "Panel on the game page": "游戏页面面板", "Private server button next to Play": "开始按钮旁显示私人服务器按钮", "Roblox cards on other pages": "其他页面的 Roblox 卡片", "Same as home": "与首页一致", "Badge on thumbnail": "缩略图角标", "Leave as is": "保持原样", "Convenience": "便捷功能", "Ctrl+K focuses Roblox search": "Ctrl+K 打开 Roblox 搜索", "Game card when hovering a friend": "悬停好友时显示游戏卡片", "Game icon in the friend list": "好友列表显示游戏图标", "Track playtime": "记录游玩时长", "“Updated” badge, days": "“已更新”标记（天）", "Game cache, minutes": "游戏缓存（分钟）", "Notify when a pinned friend comes online or switches games": "置顶好友上线或换游戏时提醒", "Header": "顶栏", "Centered search, sections on the left": "搜索居中，导航靠左", "@username under display name": "昵称下显示 @用户名", "Robux right after profile": "Robux 紧跟个人资料", "Menu on logo hover": "悬停徽标显示菜单", "Hide Charts": "隐藏 Charts", "Hide Marketplace": "隐藏 Marketplace", "Hide Create": "隐藏 Create", "Hide the Robux link": "隐藏 Robux 入口", "Hide notifications": "隐藏通知", "Hide balance": "隐藏余额", "Page": "页面", "Hide the sidebar": "隐藏侧边栏", "Hide Roblox chat": "隐藏 Roblox 聊天", "Hide the “Set up your account” banner": "隐藏“设置账户”横幅", "Hide the footer": "隐藏页脚", "Home width, px (0 = full)": "首页宽度（px，0 为全宽）", "Custom CSS": "自定义 CSS", "Cards": "卡片", "Shape on shelves": "横排卡片形状", "Size on shelves, px": "横排卡片尺寸（px）", "Shape in Recommended": "推荐区卡片形状", "Minimum width in Recommended, px": "推荐区最小宽度（px）", "Gap between games, px": "游戏间距（px）", "Corner radius, px": "圆角（px）", "Clean up titles": "精简标题", "Remove emoji and [tags]": "去除表情和 [标签]", "Emoji only": "仅去除表情", "Title lines": "标题行数", "Show player count": "显示在线人数", "Show rating": "显示好评率", "Show number of ratings": "显示评价数", "Show visits": "显示访问量", "Friend avatars on games": "游戏上显示好友头像", "Scroll shelves with the mouse wheel": "用滚轮滚动横排", "Hover card": "悬停卡片", "Open on hover": "悬停时展开", "Delay, ms": "延迟（毫秒）", "Width, px": "宽度（px）", "Show description": "显示描述", "Exact date when older than, days": "超过多少天显示具体日期", "Friends widget (settings are also in the Violentmonkey menu)": "好友组件（Violentmonkey 菜单中也有设置）", "Corner": "位置", "Right": "右侧", "Left": "左侧", "Messages button": "消息按钮", "Join button": "加入按钮", "Show offline friends": "显示离线好友", "Keep pinned friends on screen": "置顶好友常驻屏幕", "Pinned friends when offline": "显示离线的置顶好友", "Refresh statuses, seconds": "状态刷新间隔（秒）", "Lists, comma separated": "列表（逗号分隔）", "Close": "关闭", "Reset to defaults": "恢复默认", "Sections and order": "区块与顺序", "Move up": "上移", "Move down": "下移", "Individual buttons": "单独设置按钮", "style": "样式", "Outline style": "线框", "Contrast": "高对比", "Own colors": "自定义颜色", "Background (for own colors)": "背景（自定义颜色时）", "Text (for own colors)": "文字（自定义颜色时）", "radius": "圆角", "height": "高度", "Logo menu items": "徽标菜单项", "Counted while at least one Roblox tab is open.": "至少打开一个 Roblox 标签页时计时。", "Hidden games": "已隐藏的游戏", "Restore": "恢复", "Nothing is hidden yet.": "暂无隐藏内容。", "Export and import": "导出与导入", "Settings as JSON": "JSON 设置", "Press Export, or paste previously saved text here": "点击“导出”，或在此粘贴之前保存的文本", "Export": "导出", "Import": "导入", "Settings imported.": "设置已导入。", "This does not look like exported settings. Paste the whole text.": "这不像导出的设置，请粘贴完整文本。", "FoxBlox settings": "FoxBlox 设置", "Play later, With friends, Top": "稍后玩, 和好友玩, 精选", "Another one": "换一个", "Joining a private server…": "正在加入私人服务器…", "Created a free private server, joining…": "已创建免费私人服务器，正在加入…", "A free private server can’t be created here. Open the Servers tab.": "此处无法创建免费私人服务器，请打开 Servers 标签。", "Private server button (game page)": "私人服务器按钮（游戏页面）", "Join a private server or create a free one": "加入私人服务器或创建免费服务器", "Language (reloads the page)": "语言（页面将刷新）", "Auto (browser)": "自动（浏览器）", "Continue": "继续游玩", "Recommended For You": "为你推荐", "Standout Games": "精选游戏", "Roblox Sponsored": "Roblox 推广", "Messages": "消息", "About": "简介", "Lists and note": "列表与备注", "Added to bookmarks": "已加入书签", "Removed from bookmarks": "已移除书签", "Added to Favorites": "已添加到收藏", "Removed from Favorites": "已从收藏移除", "Added to “{name}”": "已加入“{name}”", "Removed from “{name}”": "已从“{name}”移除", "Undo": "撤销", "Open profile": "打开个人资料", "Join game": "加入游戏", "Edit note": "编辑备注", "Pin": "置顶", "Unpin": "取消置顶", "Copy link": "复制链接", "Link copied": "链接已复制", "Open in new tab": "在新标签页打开", "Right-click for actions": "右键查看操作", "Own right-click menu on games and friends": "游戏和好友的自定义右键菜单", "Played": "已玩过", "Favorite": "已收藏", "Disliked": "已点踩", "Has a note": "有备注", "Hide:": "隐藏：", "Badges": "徽章", "Earned": "获得于", "This game has no badges.": "此游戏没有徽章。", "Badges did not load.": "徽章加载失败。", "Back": "返回", "Sort": "排序", "Default order": "默认顺序", "Open full page": "全页打开", "Private servers are disabled in this game.": "此游戏已禁用私人服务器。", "This private server costs {n} Robux. Nothing was bought.": "私人服务器需要 {n} Robux，未进行任何购买。", "Could not create a private server: {reason}": "无法创建私人服务器：{reason}", "Servers": "服务器", "General": "常规", "Appearance": "外观", "Lists": "列表", "Data": "数据", "Log": "日志", "Rename": "重命名", "Delete": "删除", "Add": "添加", "Your lists": "你的列表", "games: {n}": "游戏数：{n}", "Copy": "复制", "Clear": "清空", "Copied": "已复制", "User ids, names and access codes are masked.": "ID、名称和访问码已打码。", "Marks on cards": "卡片标记", "Position of marks": "标记位置", "Under the picture": "图片下方", "On the picture": "图片上", "Check likes and dislikes": "检查点赞和点踩", "Like": "点赞", "Dislike": "点踩", "Friends are playing": "好友正在玩", "Roblox did not accept the vote: {reason}": "Roblox 未接受评价：{reason}", "Badges did not load. Try again in a minute.": "徽章加载失败，请一分钟后再试。"},
    es: {"Bookmarks": "Marcadores", "Random game": "Juego aleatorio", "Join (friend list)": "Unirse (lista de amigos)", "Play (in card)": "Jugar (en la ficha)", "Card icon buttons": "Botones de iconos de la ficha", "Filters and lists": "Filtros y listas", "Private server": "Servidor privado", "network": "red", "Roblox opens this item only from the sidebar. Turn the sidebar on in settings.": "Roblox solo abre esto desde la barra lateral. Actívala en los ajustes.", "Playing now": "Jugando ahora", "Approval and number of ratings": "Aprobación y número de valoraciones", "{n} visits": "{n} visitas", "Updated": "Actualizado", "Note": "Nota", "Game": "Juego", "{name} is playing": "{name} está jugando", "New list": "Nueva lista", "New list, press Enter to create": "Nueva lista, pulsa Enter para crear", "Games are still loading, try again in a few seconds.": "Los juegos aún se están cargando; prueba en unos segundos.", "Launching: {name}": "Iniciando: {name}", "Game name": "Nombre del juego", "Filter by name": "Filtrar por nombre", "Genre": "Género", "Any genre": "Cualquier género", "Rating": "Valoración", "Any rating": "Cualquier valoración", "{n}% and up": "{n}% o más", "Players online": "Jugadores conectados", "Any player count": "Cualquier número de jugadores", "{n}+": "{n}+", "Last update": "Última actualización", "Updated any time": "Actualizado en cualquier momento", "past week": "última semana", "past month": "último mes", "past 6 months": "últimos 6 meses", "Show more": "Mostrar más", "All": "Todos", "Nothing matches these filters. Relax one of them.": "Nada coincide con estos filtros. Relaja alguno.", "Could not load favorites. Reload the page.": "No se pudieron cargar los favoritos. Recarga la página.", "This list has no games yet.": "Esta lista aún no tiene juegos.", "Join friend": "Unirse al amigo", "Play": "Jugar", "Favorites": "Favoritos", "Bookmark": "Marcador", "Not interested": "No me interesa", "Creator": "Creador", "Server": "Servidor", "up to {n} players": "hasta {n} jugadores", "Created": "Creado", "You played": "Jugaste", "Friends here": "Amigos aquí", "Playtime": "Tiempo jugado", "Note about this game": "Nota sobre el juego", "The description did not load.": "No se cargó la descripción.", "No description.": "Sin descripción.", "Remove from Favorites": "Quitar de Favoritos", "Add to Favorites": "Añadir a Favoritos", "Favorites are unavailable": "Favoritos no disponibles", "Roblox did not accept the favorite change. Try again later.": "Roblox no aceptó el cambio en favoritos. Inténtalo más tarde.", "Remove bookmark": "Quitar marcador", "Add bookmark": "Añadir marcador", "Game hidden. You can restore it in settings.": "Juego oculto. Puedes restaurarlo en los ajustes.", "Loading…": "Cargando…", "Create on the game page": "Crear en la página del juego", "Bookmarked": "En marcadores", "Bookmark it": "Guardar en marcadores", "Hidden from recommendations": "Oculto de las recomendaciones", "Join {name}": "Unirse a {name}", "Liked": "Te gusta", "Ratings": "Valoraciones", "Visits": "Visitas", "In favorites": "En favoritos", "Your playtime": "Has jugado", "Pinned friends": "Amigos fijados", "Friends": "Amigos", "Settings": "Ajustes", "Find a friend": "Buscar amigo", "Note, press Enter to save": "Nota, pulsa Enter para guardar", "In game": "En juego", "friends here: {n}": "amigos aquí: {n}", "In Studio": "En Studio", "Online": "Conectado", "Offline": "Desconectado", "Note about this friend": "Nota sobre el amigo", "Pin or unpin": "Fijar o desfijar", "Join": "Unirse", "Roblox did not return the friend list. Retrying in 20 seconds.": "Roblox no devolvió la lista de amigos. Reintento en 20 segundos.", "No one found": "No se encontró a nadie", "{name} is playing: {game}": "{name} está jugando: {game}", "{name} is online": "{name} está conectado", "a game": "un juego", "Square": "Cuadrado", "Theme": "Tema", "Same as Roblox": "Como Roblox", "Dark": "Oscuro", "Black (OLED)": "Negro (OLED)", "Violet": "Violeta", "Light": "Claro", "Forest": "Bosque", "Rose": "Rosa", "Custom": "Personalizado", "Override the theme accent with mine": "Usar mi color de acento", "Accent": "Acento", "Card style": "Estilo de las fichas", "Flat": "Plano", "Panel": "Con fondo", "Outline": "Contorno", "Lift on hover": "Se elevan", "Hide the stock home page until the new one is ready": "Ocultar la portada original hasta que cargue la nueva", "Custom theme: background": "Tema propio: fondo", "Custom theme: surfaces": "Tema propio: superficies", "Custom theme: text": "Tema propio: texto", "Custom theme: secondary text": "Tema propio: texto secundario", "Text size, px": "Tamaño del texto, px", "System font": "Fuente del sistema", "Animations": "Animaciones", "Style Play Overlay buttons to match": "Adaptar los botones de Play Overlay", "Other pages": "Otras páginas", "Hide the sidebar everywhere": "Ocultar la barra lateral en todas partes", "Friends widget everywhere": "Panel de amigos en todas partes", "Hover cards everywhere": "Fichas emergentes en todas partes", "Panel on the game page": "Panel en la página del juego", "Private server button next to Play": "Botón de servidor privado junto a Jugar", "Roblox cards on other pages": "Fichas de Roblox en otras páginas", "Same as home": "Como en inicio", "Badge on thumbnail": "Etiqueta sobre la miniatura", "Leave as is": "No cambiar", "Convenience": "Comodidades", "Ctrl+K focuses Roblox search": "Ctrl+K abre el buscador de Roblox", "Game card when hovering a friend": "Ficha del juego al pasar sobre un amigo", "Game icon in the friend list": "Icono del juego en la lista de amigos", "Track playtime": "Contar el tiempo jugado", "“Updated” badge, days": "Etiqueta «Actualizado», días", "Game cache, minutes": "Caché de juegos, minutos", "Notify when a pinned friend comes online or switches games": "Avisar cuando un amigo fijado se conecte o cambie de juego", "Header": "Cabecera", "Centered search, sections on the left": "Buscador centrado, secciones a la izquierda", "@username under display name": "@usuario bajo el nombre", "Robux right after profile": "Robux justo después del perfil", "Menu on logo hover": "Menú al pasar sobre el logo", "Hide Charts": "Ocultar Charts", "Hide Marketplace": "Ocultar Marketplace", "Hide Create": "Ocultar Create", "Hide the Robux link": "Ocultar el enlace de Robux", "Hide notifications": "Ocultar notificaciones", "Hide balance": "Ocultar el saldo", "Page": "Página", "Hide the sidebar": "Ocultar la barra lateral", "Hide Roblox chat": "Ocultar el chat de Roblox", "Hide the “Set up your account” banner": "Ocultar el aviso «Set up your account»", "Hide the footer": "Ocultar el pie de página", "Home width, px (0 = full)": "Ancho de inicio, px (0 = completo)", "Custom CSS": "CSS propio", "Cards": "Fichas", "Shape on shelves": "Forma en las filas", "Size on shelves, px": "Tamaño en las filas, px", "Shape in Recommended": "Forma en Recomendados", "Minimum width in Recommended, px": "Ancho mínimo en Recomendados, px", "Gap between games, px": "Espacio entre juegos, px", "Corner radius, px": "Radio de esquinas, px", "Clean up titles": "Limpiar títulos", "Remove emoji and [tags]": "Quitar emojis y [etiquetas]", "Emoji only": "Solo emojis", "Title lines": "Líneas del título", "Show player count": "Mostrar jugadores", "Show rating": "Mostrar valoración", "Show number of ratings": "Mostrar número de valoraciones", "Show visits": "Mostrar visitas", "Friend avatars on games": "Avatares de amigos en los juegos", "Scroll shelves with the mouse wheel": "Desplazar filas con la rueda", "Hover card": "Ficha emergente", "Open on hover": "Abrir al pasar el cursor", "Delay, ms": "Retardo, ms", "Width, px": "Ancho, px", "Show description": "Mostrar descripción", "Exact date when older than, days": "Fecha exacta si supera, días", "Friends widget (settings are also in the Violentmonkey menu)": "Panel de amigos (ajustes también en el menú de Violentmonkey)", "Corner": "Esquina", "Right": "Derecha", "Left": "Izquierda", "Messages button": "Botón de mensajes", "Join button": "Botón Unirse", "Show offline friends": "Mostrar amigos desconectados", "Keep pinned friends on screen": "Mantener fijados en pantalla", "Pinned friends when offline": "Fijados desconectados", "Refresh statuses, seconds": "Actualizar estados, segundos", "Lists, comma separated": "Listas separadas por comas", "Close": "Cerrar", "Reset to defaults": "Restablecer", "Sections and order": "Bloques y orden", "Move up": "Subir", "Move down": "Bajar", "Individual buttons": "Botones por separado", "style": "estilo", "Outline style": "Delineado", "Contrast": "Contraste", "Own colors": "Colores propios", "Background (for own colors)": "Fondo (para colores propios)", "Text (for own colors)": "Texto (para colores propios)", "radius": "radio", "height": "altura", "Logo menu items": "Elementos del menú del logo", "Counted while at least one Roblox tab is open.": "Se cuenta mientras haya una pestaña de Roblox abierta.", "Hidden games": "Juegos ocultos", "Restore": "Restaurar", "Nothing is hidden yet.": "Aún no hay nada oculto.", "Export and import": "Exportar e importar", "Settings as JSON": "Ajustes en JSON", "Press Export, or paste previously saved text here": "Pulsa Exportar o pega aquí un texto guardado", "Export": "Exportar", "Import": "Importar", "Settings imported.": "Ajustes importados.", "This does not look like exported settings. Paste the whole text.": "Esto no parece una exportación. Pega el texto completo.", "FoxBlox settings": "Ajustes de FoxBlox", "Play later, With friends, Top": "Para luego, Con amigos, Top", "Another one": "Otro", "Joining a private server…": "Entrando en un servidor privado…", "Created a free private server, joining…": "Servidor privado gratuito creado, entrando…", "A free private server can’t be created here. Open the Servers tab.": "No se puede crear un servidor privado gratis aquí. Abre la pestaña Servers.", "Private server button (game page)": "Botón de servidor privado (página del juego)", "Join a private server or create a free one": "Entrar en un servidor privado o crear uno gratis", "Language (reloads the page)": "Idioma (recarga la página)", "Auto (browser)": "Automático (navegador)", "Continue": "Continuar", "Recommended For You": "Recomendados para ti", "Standout Games": "Juegos destacados", "Roblox Sponsored": "Patrocinado por Roblox", "Messages": "Mensajes", "About": "Información", "Lists and note": "Listas y nota", "Added to bookmarks": "Añadido a marcadores", "Removed from bookmarks": "Quitado de marcadores", "Added to Favorites": "Añadido a Favoritos", "Removed from Favorites": "Quitado de Favoritos", "Added to “{name}”": "Añadido a «{name}»", "Removed from “{name}”": "Quitado de «{name}»", "Undo": "Deshacer", "Open profile": "Abrir perfil", "Join game": "Unirse al juego", "Edit note": "Editar nota", "Pin": "Fijar", "Unpin": "Desfijar", "Copy link": "Copiar enlace", "Link copied": "Enlace copiado", "Open in new tab": "Abrir en pestaña nueva", "Right-click for actions": "Clic derecho: acciones", "Own right-click menu on games and friends": "Menú propio con clic derecho en juegos y amigos", "Played": "Jugado", "Favorite": "En favoritos", "Disliked": "No te gusta", "Has a note": "Tiene nota", "Hide:": "Ocultar:", "Badges": "Insignias", "Earned": "Obtenida", "This game has no badges.": "Este juego no tiene insignias.", "Badges did not load.": "No se cargaron las insignias.", "Back": "Atrás", "Sort": "Ordenar", "Default order": "Orden original", "Open full page": "Abrir a página completa", "Private servers are disabled in this game.": "Los servidores privados están desactivados en este juego.", "This private server costs {n} Robux. Nothing was bought.": "El servidor privado cuesta {n} Robux. No se compró nada.", "Could not create a private server: {reason}": "No se pudo crear el servidor privado: {reason}", "Servers": "Servidores", "General": "General", "Appearance": "Apariencia", "Lists": "Listas", "Data": "Datos", "Log": "Registro", "Rename": "Renombrar", "Delete": "Eliminar", "Add": "Añadir", "Your lists": "Tus listas", "games: {n}": "juegos: {n}", "Copy": "Copiar", "Clear": "Borrar", "Copied": "Copiado", "User ids, names and access codes are masked.": "Los ID, nombres y códigos de acceso están ocultos.", "Marks on cards": "Marcas en las fichas", "Position of marks": "Posición de las marcas", "Under the picture": "Bajo la imagen", "On the picture": "Sobre la imagen", "Check likes and dislikes": "Consultar me gusta y no me gusta", "Like": "Me gusta", "Dislike": "No me gusta", "Friends are playing": "Tus amigos juegan", "Roblox did not accept the vote: {reason}": "Roblox no aceptó el voto: {reason}", "Badges did not load. Try again in a minute.": "No se cargaron las insignias. Prueba en un minuto."},
    pt: {"Bookmarks": "Marcadores", "Random game": "Jogo aleatório", "Join (friend list)": "Entrar (lista de amigos)", "Play (in card)": "Jogar (no cartão)", "Card icon buttons": "Botões de ícone do cartão", "Filters and lists": "Filtros e listas", "Private server": "Servidor privado", "network": "rede", "Roblox opens this item only from the sidebar. Turn the sidebar on in settings.": "O Roblox só abre isso pela barra lateral. Ative-a nas configurações.", "Playing now": "Jogando agora", "Approval and number of ratings": "Aprovação e número de avaliações", "{n} visits": "{n} visitas", "Updated": "Atualizado", "Note": "Nota", "Game": "Jogo", "{name} is playing": "{name} está jogando", "New list": "Nova lista", "New list, press Enter to create": "Nova lista, pressione Enter para criar", "Games are still loading, try again in a few seconds.": "Os jogos ainda estão carregando; tente em alguns segundos.", "Launching: {name}": "Iniciando: {name}", "Game name": "Nome do jogo", "Filter by name": "Filtrar por nome", "Genre": "Gênero", "Any genre": "Qualquer gênero", "Rating": "Avaliação", "Any rating": "Qualquer avaliação", "{n}% and up": "{n}% ou mais", "Players online": "Jogadores online", "Any player count": "Qualquer número de jogadores", "{n}+": "{n}+", "Last update": "Última atualização", "Updated any time": "Atualizado a qualquer momento", "past week": "última semana", "past month": "último mês", "past 6 months": "últimos 6 meses", "Show more": "Mostrar mais", "All": "Todos", "Nothing matches these filters. Relax one of them.": "Nada corresponde a esses filtros. Afrouxe um deles.", "Could not load favorites. Reload the page.": "Não foi possível carregar os favoritos. Recarregue a página.", "This list has no games yet.": "Esta lista ainda não tem jogos.", "Join friend": "Entrar com o amigo", "Play": "Jogar", "Favorites": "Favoritos", "Bookmark": "Marcador", "Not interested": "Não tenho interesse", "Creator": "Criador", "Server": "Servidor", "up to {n} players": "até {n} jogadores", "Created": "Criado", "You played": "Você jogou", "Friends here": "Amigos aqui", "Playtime": "Tempo jogado", "Note about this game": "Nota sobre o jogo", "The description did not load.": "A descrição não carregou.", "No description.": "Sem descrição.", "Remove from Favorites": "Remover dos Favoritos", "Add to Favorites": "Adicionar aos Favoritos", "Favorites are unavailable": "Favoritos indisponíveis", "Roblox did not accept the favorite change. Try again later.": "O Roblox não aceitou a mudança nos favoritos. Tente mais tarde.", "Remove bookmark": "Remover marcador", "Add bookmark": "Adicionar marcador", "Game hidden. You can restore it in settings.": "Jogo ocultado. Você pode restaurá-lo nas configurações.", "Loading…": "Carregando…", "Create on the game page": "Criar na página do jogo", "Bookmarked": "Nos marcadores", "Bookmark it": "Salvar nos marcadores", "Hidden from recommendations": "Oculto das recomendações", "Join {name}": "Entrar com {name}", "Liked": "Curtido", "Ratings": "Avaliações", "Visits": "Visitas", "In favorites": "Nos favoritos", "Your playtime": "Você jogou", "Pinned friends": "Amigos fixados", "Friends": "Amigos", "Settings": "Configurações", "Find a friend": "Buscar amigo", "Note, press Enter to save": "Nota, pressione Enter para salvar", "In game": "Jogando", "friends here: {n}": "amigos aqui: {n}", "In Studio": "No Studio", "Online": "Online", "Offline": "Offline", "Note about this friend": "Nota sobre o amigo", "Pin or unpin": "Fixar ou desafixar", "Join": "Entrar", "Roblox did not return the friend list. Retrying in 20 seconds.": "O Roblox não retornou a lista de amigos. Nova tentativa em 20 segundos.", "No one found": "Ninguém encontrado", "{name} is playing: {game}": "{name} está jogando: {game}", "{name} is online": "{name} está online", "a game": "um jogo", "Square": "Quadrado", "Theme": "Tema", "Same as Roblox": "Igual ao Roblox", "Dark": "Escuro", "Black (OLED)": "Preto (OLED)", "Violet": "Violeta", "Light": "Claro", "Forest": "Floresta", "Rose": "Rosa", "Custom": "Personalizado", "Override the theme accent with mine": "Usar minha cor de destaque", "Accent": "Destaque", "Card style": "Estilo dos cartões", "Flat": "Plano", "Panel": "Com fundo", "Outline": "Contorno", "Lift on hover": "Elevam ao passar", "Hide the stock home page until the new one is ready": "Ocultar a página original até a nova carregar", "Custom theme: background": "Tema próprio: fundo", "Custom theme: surfaces": "Tema próprio: superfícies", "Custom theme: text": "Tema próprio: texto", "Custom theme: secondary text": "Tema próprio: texto secundário", "Text size, px": "Tamanho do texto, px", "System font": "Fonte do sistema", "Animations": "Animações", "Style Play Overlay buttons to match": "Adaptar os botões do Play Overlay", "Other pages": "Outras páginas", "Hide the sidebar everywhere": "Ocultar a barra lateral em todo lugar", "Friends widget everywhere": "Painel de amigos em todo lugar", "Hover cards everywhere": "Cartões flutuantes em todo lugar", "Panel on the game page": "Painel na página do jogo", "Private server button next to Play": "Botão de servidor privado ao lado de Jogar", "Roblox cards on other pages": "Cartões do Roblox em outras páginas", "Same as home": "Como na página inicial", "Badge on thumbnail": "Selo sobre a miniatura", "Leave as is": "Não alterar", "Convenience": "Comodidades", "Ctrl+K focuses Roblox search": "Ctrl+K abre a busca do Roblox", "Game card when hovering a friend": "Cartão do jogo ao passar sobre um amigo", "Game icon in the friend list": "Ícone do jogo na lista de amigos", "Track playtime": "Contar o tempo jogado", "“Updated” badge, days": "Selo “Atualizado”, dias", "Game cache, minutes": "Cache de jogos, minutos", "Notify when a pinned friend comes online or switches games": "Avisar quando um amigo fixado entrar ou trocar de jogo", "Header": "Cabeçalho", "Centered search, sections on the left": "Busca centralizada, seções à esquerda", "@username under display name": "@usuário abaixo do nome", "Robux right after profile": "Robux logo após o perfil", "Menu on logo hover": "Menu ao passar sobre o logo", "Hide Charts": "Ocultar Charts", "Hide Marketplace": "Ocultar Marketplace", "Hide Create": "Ocultar Create", "Hide the Robux link": "Ocultar o link de Robux", "Hide notifications": "Ocultar notificações", "Hide balance": "Ocultar o saldo", "Page": "Página", "Hide the sidebar": "Ocultar a barra lateral", "Hide Roblox chat": "Ocultar o chat do Roblox", "Hide the “Set up your account” banner": "Ocultar o aviso “Set up your account”", "Hide the footer": "Ocultar o rodapé", "Home width, px (0 = full)": "Largura do início, px (0 = total)", "Custom CSS": "CSS próprio", "Cards": "Cartões", "Shape on shelves": "Formato nas fileiras", "Size on shelves, px": "Tamanho nas fileiras, px", "Shape in Recommended": "Formato em Recomendados", "Minimum width in Recommended, px": "Largura mínima em Recomendados, px", "Gap between games, px": "Espaço entre jogos, px", "Corner radius, px": "Raio dos cantos, px", "Clean up titles": "Limpar títulos", "Remove emoji and [tags]": "Remover emojis e [tags]", "Emoji only": "Só emojis", "Title lines": "Linhas do título", "Show player count": "Mostrar jogadores", "Show rating": "Mostrar avaliação", "Show number of ratings": "Mostrar número de avaliações", "Show visits": "Mostrar visitas", "Friend avatars on games": "Avatares de amigos nos jogos", "Scroll shelves with the mouse wheel": "Rolar fileiras com a roda", "Hover card": "Cartão flutuante", "Open on hover": "Abrir ao passar o cursor", "Delay, ms": "Atraso, ms", "Width, px": "Largura, px", "Show description": "Mostrar descrição", "Exact date when older than, days": "Data exata quando passar de, dias", "Friends widget (settings are also in the Violentmonkey menu)": "Painel de amigos (ajustes também no menu do Violentmonkey)", "Corner": "Canto", "Right": "Direita", "Left": "Esquerda", "Messages button": "Botão de mensagens", "Join button": "Botão Entrar", "Show offline friends": "Mostrar amigos offline", "Keep pinned friends on screen": "Manter fixados na tela", "Pinned friends when offline": "Fixados offline", "Refresh statuses, seconds": "Atualizar status, segundos", "Lists, comma separated": "Listas separadas por vírgulas", "Close": "Fechar", "Reset to defaults": "Restaurar padrão", "Sections and order": "Blocos e ordem", "Move up": "Subir", "Move down": "Descer", "Individual buttons": "Botões individuais", "style": "estilo", "Outline style": "Delineado", "Contrast": "Contraste", "Own colors": "Cores próprias", "Background (for own colors)": "Fundo (para cores próprias)", "Text (for own colors)": "Texto (para cores próprias)", "radius": "raio", "height": "altura", "Logo menu items": "Itens do menu do logo", "Counted while at least one Roblox tab is open.": "Contado enquanto houver uma aba do Roblox aberta.", "Hidden games": "Jogos ocultos", "Restore": "Restaurar", "Nothing is hidden yet.": "Nada oculto ainda.", "Export and import": "Exportar e importar", "Settings as JSON": "Configurações em JSON", "Press Export, or paste previously saved text here": "Clique em Exportar ou cole aqui um texto salvo", "Export": "Exportar", "Import": "Importar", "Settings imported.": "Configurações importadas.", "This does not look like exported settings. Paste the whole text.": "Isto não parece uma exportação. Cole o texto inteiro.", "FoxBlox settings": "Configurações do FoxBlox", "Play later, With friends, Top": "Jogar depois, Com amigos, Top", "Another one": "Outro", "Joining a private server…": "Entrando em um servidor privado…", "Created a free private server, joining…": "Servidor privado gratuito criado, entrando…", "A free private server can’t be created here. Open the Servers tab.": "Não dá para criar um servidor privado grátis aqui. Abra a aba Servers.", "Private server button (game page)": "Botão de servidor privado (página do jogo)", "Join a private server or create a free one": "Entrar em um servidor privado ou criar um grátis", "Language (reloads the page)": "Idioma (recarrega a página)", "Auto (browser)": "Automático (navegador)", "Continue": "Continuar", "Recommended For You": "Recomendados para você", "Standout Games": "Jogos em destaque", "Roblox Sponsored": "Patrocinado pelo Roblox", "Messages": "Mensagens", "About": "Sobre", "Lists and note": "Listas e nota", "Added to bookmarks": "Adicionado aos marcadores", "Removed from bookmarks": "Removido dos marcadores", "Added to Favorites": "Adicionado aos Favoritos", "Removed from Favorites": "Removido dos Favoritos", "Added to “{name}”": "Adicionado a “{name}”", "Removed from “{name}”": "Removido de “{name}”", "Undo": "Desfazer", "Open profile": "Abrir perfil", "Join game": "Entrar no jogo", "Edit note": "Editar nota", "Pin": "Fixar", "Unpin": "Desafixar", "Copy link": "Copiar link", "Link copied": "Link copiado", "Open in new tab": "Abrir em nova aba", "Right-click for actions": "Clique direito: ações", "Own right-click menu on games and friends": "Menu próprio no clique direito em jogos e amigos", "Played": "Jogado", "Favorite": "Favorito", "Disliked": "Não curtido", "Has a note": "Tem nota", "Hide:": "Ocultar:", "Badges": "Emblemas", "Earned": "Obtido", "This game has no badges.": "Este jogo não tem emblemas.", "Badges did not load.": "Os emblemas não carregaram.", "Back": "Voltar", "Sort": "Ordenar", "Default order": "Ordem original", "Open full page": "Abrir em página inteira", "Private servers are disabled in this game.": "Servidores privados estão desativados neste jogo.", "This private server costs {n} Robux. Nothing was bought.": "O servidor privado custa {n} Robux. Nada foi comprado.", "Could not create a private server: {reason}": "Não foi possível criar o servidor privado: {reason}", "Servers": "Servidores", "General": "Geral", "Appearance": "Aparência", "Lists": "Listas", "Data": "Dados", "Log": "Registro", "Rename": "Renomear", "Delete": "Excluir", "Add": "Adicionar", "Your lists": "Suas listas", "games: {n}": "jogos: {n}", "Copy": "Copiar", "Clear": "Limpar", "Copied": "Copiado", "User ids, names and access codes are masked.": "IDs, nomes e códigos de acesso são ocultados.", "Marks on cards": "Marcas nos cartões", "Position of marks": "Posição das marcas", "Under the picture": "Abaixo da imagem", "On the picture": "Sobre a imagem", "Check likes and dislikes": "Verificar curtidas e descurtidas", "Like": "Curtir", "Dislike": "Não curtir", "Friends are playing": "Amigos jogando", "Roblox did not accept the vote: {reason}": "O Roblox não aceitou o voto: {reason}", "Badges did not load. Try again in a minute.": "Os emblemas não carregaram. Tente em um minuto."},
  };
  const browserLocales = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
  const detected = browserLocales.map((l) => l.slice(0, 2).toLowerCase()).find((l) => l === 'en' || I18N[l]) || 'en';
  const LANG = cfg.lang === 'auto' ? detected : cfg.lang;
  // words (relative time, compact numbers) follow the UI language, calendar dates follow the browser
  const LOCALE = browserLocales.find((l) => l.toLowerCase().startsWith(LANG)) || LANG;
  const DATE_LOCALE = cfg.lang === 'auto' ? browserLocales[0] : LOCALE;
  const t = (key, vars = {}) => Object.entries(vars).reduce((out, [k, v]) => out.replace(`{${k}}`, () => v), I18N[LANG]?.[key] || key);
  const SECTION_NAMES = {
    continue: t('Continue'), favorites: t('Favorites'), bookmarks: t('Bookmarks'),
    now: t('Friends are playing'), recommended: t('Recommended For You'), standout: t('Standout Games'), sponsor: t('Roblox Sponsored'),
  };
  const BUTTONS = {
    friends: [t('Friends'), '.r2 .r2-fab[data-a="friends"]', 'roblox', 40],
    messages: [t('Messages'), '.r2 [data-a="msg"] .r2-fab', 'roblox', 40],
    play: [t('Play (in card)'), '.r2 button[data-a="play"]', 'accent', 36],
    private: [t('Private server button (game page)'), '.r2.r2-private', 'roblox', 40],
    actions: [t('Card icon buttons'), '.r2 .r2-actions button:not([data-a="play"])', 'roblox', 36],
    filters: [t('Filters and lists'), '.r2 .r2-head > select, .r2 .r2-head > input, .r2 .r2-head > button, .r2 .r2-sec > button, .r2 .r2-lists > button', 'roblox', 34],
  };
  const btnCfg = (k) => ({ look: BUTTONS[k][2], bg: '#335fff', color: '#ffffff', radius: 8, height: BUTTONS[k][3], ...cfg.btn[k] });
  if (!cfg.order.includes('now')) cfg.order.splice(cfg.order.indexOf('continue') + 1, 0, 'now');
  cfg.order = [...new Set([...cfg.order, ...SECTION_KEYS])].filter((k) => SECTION_KEYS.includes(k));

  let bookmarks = read('bookmarks', {});
  let hidden = read('hidden', {});
  let lastPlayed = read('lastPlayed', {});
  let pins = read('pins', []);
  const filters = Object.assign({ genre: '', rating: 0, online: 0, days: 0, text: '' }, read('filters', {}));
  filters.text = '';

  // Roblox switches pages without reloading, so the route is evaluated every time
  const isHome = () => /^(\/[a-z]{2})?\/home/i.test(location.pathname);
  const gamePid = () => location.pathname.match(/^(?:\/[a-z]{2})?\/games\/(\d+)/i)?.[1];
  const THEMES = { // background, surface, text, muted, is dark, accent
    dark: ['#111216', '#272a31', '#f4f5f6', '#a9adb6', true],
    black: ['#000000', '#17181b', '#eeeff1', '#94979f', true],
    nord: ['#2e3440', '#3b4252', '#eceff4', '#b4bccb', true],
    violet: ['#17131f', '#2b2438', '#f3eefc', '#aea3c2', true],
    light: ['#f7f7f8', '#e9eaed', '#202227', '#62666f', false],
    steam: ['#1b2838', '#2a475e', '#dfe6ec', '#8f98a0', true, '#1a9fff'],
    discord: ['#313338', '#2b2d31', '#f2f3f5', '#949ba4', true, '#5865f2'],
    vk: ['#141414', '#222222', '#e1e3e6', '#828282', true, '#0077ff'],
    dracula: ['#282a36', '#3a3d4e', '#f8f8f2', '#a9adc6', true, '#bd93f9'],
    mocha: ['#1e1e2e', '#313244', '#cdd6f4', '#a6adc8', true, '#89b4fa'],
    tokyo: ['#1a1b26', '#292e42', '#c0caf5', '#8890b5', true, '#7aa2f7'],
    gruvbox: ['#282828', '#3c3836', '#ebdbb2', '#a89984', true, '#d79921'],
    forest: ['#101a14', '#1f3027', '#e4efe7', '#95ab9c', true, '#2f9e63'],
    rose: ['#fff5f7', '#fbe3e9', '#3d2029', '#8a6470', false, '#d6336c'],
  };
  let userMeta = {}, me;
  const games = new Map(Object.entries(read('gameCache', {}))); // universeId -> data (cache)
  const images = new Map(Object.entries(read('imageCache', {})).filter(([, v]) => Date.now() - v[1] < 864e5).map(([k, v]) => [k, v[0]]));
  const played = read('played', {}), votes = read('votes', {});
  let unread = 0, requests = 0;
  let friends = [], favorites = [];
  let notes = read('notes', {}); // "g:uid" or "u:id" -> text
  let playtime = read('playtime', {}); // uid -> ms
  Object.values(bookmarks).forEach((b) => { if (!b.lists) { b.lists = b.tag ? [b.tag] : []; delete b.tag; } });

  /* ═════════ Utilities ═════════ */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const chunk = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
  const sleep = (ms) => new Promise((f) => setTimeout(f, ms));
  const short = new Intl.NumberFormat(LOCALE, { notation: 'compact', maximumFractionDigits: 1 });
  const num = (n) => (n == null ? '—' : short.format(n));
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const setHtml = (e, html) => { if (e.dataset.h !== html) { e.dataset.h = html; e.innerHTML = html; } };
  const setChildren = (parent, nodes) => {
    if (nodes.length === parent.children.length && nodes.every((n, i) => parent.children[i] === n)) return;
    parent.replaceChildren(...nodes);
  };
  const ICONS = {
    play: '<path d="M7 4v16l13-8z" fill="currentColor"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/>',
    mark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    pin: '<path d="M9 3h6l-1 7 4 4H6l4-4zM12 14v7"/>',
    gear: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 20h8"/>',
    check: '<path d="M5 13l4 4L19 7"/>',
    up: '<path d="M7 11v9H4v-9zM7 11l4-7c2 0 3 1 2 4l-1 2h6c1 0 2 1 2 2l-2 7c0 1-1 1-2 1H7"/>',
    down: '<path d="M17 13V4h3v9zM17 13l-4 7c-2 0-3-1-2-4l1-2H6c-1 0-2-1-2-2l2-7c0-1 1-1 2-1h9"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    hide: '<circle cx="12" cy="12" r="8"/><path d="M6.5 6.5l11 11"/>',
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

  function cleanText(s) {
    if (cfg.cleanTitles === 'off') return String(s || '');
    let out = String(s || '').replace(/(?![©®™])\p{Extended_Pictographic}|[\uFE0F\u200D\u20E3]|\p{Regional_Indicator}|\p{Emoji_Modifier}/gu, '');
    if (cfg.cleanTitles === 'tags') out = out.replace(/\[[^\]]*\]|【[^】]*】/g, '');
    out = out.replace(/([!?.~=\-_*|•])\1{2,}/g, '$1').replace(/[ \t]{2,}/g, ' ').trim();
    return out.replace(/^[\s|:\-–—]+|[\s|:\-–—]+$/g, '') || String(s).trim();
  }

  /* ═════════ Log: kept for the settings dialog, personal data is masked ═════════ */
  const logs = read('logs', []);
  let logTimer;
  function redact(text) {
    let out = String(text)
      .replace(/(accessCode=|linkCode=)[^&\s"]+/gi, '$1***')
      .replace(/(users\/|userIds?=|badgeIds=)[\d,%C]+/gi, '$1***')
      .replace(/(vip-servers\/)\d+/gi, '$1***')
      .replace(/[\w-]{32,}/g, '***');
    for (const secret of [me, userMeta.name, userMeta.displayname, ...friends.flatMap((f) => [String(f.id), f.name])]) {
      if (secret && String(secret).length > 2) out = out.split(String(secret)).join('***');
    }
    return out;
  }
  function log(level, ...parts) {
    const text = redact(parts.map((p) => (p instanceof Error ? p.message : typeof p === 'object' ? JSON.stringify(p) : p)).join(' ')).slice(0, 300);
    logs.push(`${new Date().toISOString().slice(11, 19)} ${level.toUpperCase()} ${text}`);
    logs.splice(0, logs.length - 300);
    (level === 'error' ? console.error : level === 'warn' ? console.warn : console.debug)('[FoxBlox]', text);
    logTimer ||= setTimeout(() => { logTimer = null; write('logs', logs); }, 2000);
  }

  /* ═════════ Requests: paced per host, back-off shared by all tabs ═════════ */
  let csrf = '', active = 0;
  const queue = [], nextAt = new Map();
  // a 429 pauses only the host that sent it; waiting happens before a request slot is taken
  const GAPS = { 'badges.roblox.com': 1500 };
  async function slot(host) {
    const at = Math.max(Date.now(), nextAt.get(host) || 0, read('pauses', {})[host] || 0);
    nextAt.set(host, at + (GAPS[host] || 150));
    if (at > Date.now()) await sleep(at - Date.now());
    while (active >= 4) await new Promise((f) => queue.push(f));
    active++;
  }
  async function api(url, body, { retries = 4, method = 'POST' } = {}) {
    const { host, pathname } = new URL(url);
    for (let attempt = 0; ; attempt++) {
      await slot(host);
      let r;
      try {
        const opt = { credentials: 'include', headers: {} };
        if (body !== undefined) {
          csrf ||= document.querySelector('meta[name="csrf-token"]')?.dataset.token || '';
          Object.assign(opt, { method, body: JSON.stringify(body) });
          opt.headers = { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrf };
        }
        r = await fetch(url, opt);
      } catch (e) {
        if (attempt >= Math.min(retries, 2)) { log('warn', host + pathname, 'network', e); throw e; }
      } finally {
        active--;
        queue.shift()?.();
      }
      if (r?.ok) return r.json();
      const token = r?.headers.get('x-csrf-token');
      if (r?.status === 403 && token && token !== csrf && attempt < 2) { csrf = token; continue; }
      const retryable = !r || [429, 500, 502, 503].includes(r.status);
      const wait = (+r?.headers.get('retry-after') || Math.min(30, 2 ** (attempt + 1))) * 1000 + Math.random() * 700;
      if (r?.status === 429) write('pauses', { ...read('pauses', {}), [host]: Date.now() + wait });
      if (!retryable || attempt >= retries) {
        const data = await r?.json().catch(() => null);
        const message = data?.errors?.map((e) => e.userFacingMessage || e.message).filter(Boolean).join('; ') || '';
        log('warn', host + pathname, `HTTP ${r?.status || 'network'}`, message);
        throw Object.assign(new Error(message || `HTTP ${r?.status || t('network')}`), { status: r?.status });
      }
      log('info', host + pathname, `HTTP ${r?.status || 'network'}, retry in ${Math.round(wait / 1000)}s`);
      await sleep(wait);
    }
  }

  function toast(msg, actionLabel, action) {
    $('.r2-toast')?.remove();
    const box = el('div', 'r2 r2-toast', `<span>${esc(msg)}</span>`);
    if (action) {
      const b = el('button', '', esc(actionLabel));
      b.type = 'button';
      b.onclick = () => { box.remove(); action(); };
      box.append(b);
    }
    document.body.append(box);
    setTimeout(() => box.remove(), action ? 6000 : 3000);
  }

  const fullDate = (iso) => new Date(iso).toLocaleString(DATE_LOCALE, { dateStyle: 'long', timeStyle: 'short' });
  const rtf = new Intl.RelativeTimeFormat(LOCALE);
  function relDate(iso) {
    const sec = Math.max(0, (Date.now() - new Date(iso)) / 1000);
    if (sec > cfg.fullDateAfter * 86400) return new Date(iso).toLocaleDateString(DATE_LOCALE, { dateStyle: 'medium' });
    const [size, unit] = [[31536000, 'year'], [2592000, 'month'], [86400, 'day'], [3600, 'hour'], [60, 'minute']]
      .find(([s]) => sec >= s) || [1, 'second'];
    return rtf.format(-Math.floor(sec / size), unit);
  }

  /* ═════════ Loading queue: one batch at a time to avoid HTTP 429 ═════════ */
  const waiting = new Map(); // uid -> promise
  let chain = Promise.resolve();
  const fresh = (g) => g && Date.now() - g.at < cfg.cacheMin * 60e3;
  function fetchGames(uids) {
    const need = [...new Set(uids)].filter((u) => !fresh(games.get(u)) && !waiting.has(u));
    for (const part of chunk(need, 50)) {
      const job = chain.then(async () => {
        try {
          const q = part.join(',');
          const [info, votes] = await Promise.all([
            api(`https://games.roblox.com/v1/games?universeIds=${q}`),
            api(`https://games.roblox.com/v1/games/votes?universeIds=${q}`),
          ]);
          const v = new Map(votes.data.map((x) => [x.id, x]));
          info.data.forEach((g) => games.set(String(g.id), { ...g, votes: v.get(g.id), at: Date.now() }));
          part.forEach((u) => (games.has(u) ? waiting.delete(u) : setTimeout(() => waiting.delete(u), 60000)));
          cacheSoon();
          schedule();
          await sleep(250);
        } catch (e) {
          log('warn', 'games', e);
          setTimeout(() => part.forEach((u) => waiting.delete(u)), 20000);
        }
      });
      chain = job;
      part.forEach((u) => waiting.set(u, job));
    }
    return Promise.all(uids.map((u) => waiting.get(u)));
  }
  let saveTimer;
  function saveCache() {
    clearTimeout(saveTimer);
    saveTimer = null;
    const merged = { ...read('gameCache', {}) };
    games.forEach((g, k) => { if (!merged[k] || merged[k].at < g.at) merged[k] = { ...g, description: (g.description || '').slice(0, 2000) }; });
    write('gameCache', Object.fromEntries(Object.entries(merged).filter(([, g]) => fresh(g)).sort((a, b) => a[1].at - b[1].at).slice(-800)));
    write('imageCache', Object.fromEntries([...images].filter(([, v]) => v).slice(-1500).map(([k, v]) => [k, [v, Date.now()]])));
  }
  const cacheSoon = () => { saveTimer ||= setTimeout(saveCache, 3000); };
  addEventListener('pagehide', saveCache);

  const imagePending = new Set(), imageMiss = new Map(); // key -> { tries, after }
  const RETRY_IN = [3, 8, 20, 60];
  async function fetchImages(uids, shape) {
    const need = uids.filter((u) => {
      const key = `${u}:${shape}`, miss = imageMiss.get(key);
      return !images.get(key) && !imagePending.has(key) && (!miss || (miss.tries <= RETRY_IN.length && Date.now() >= miss.after));
    });
    need.forEach((u) => imagePending.add(`${u}:${shape}`));
    for (const part of chunk(need, 50)) {
      try {
        const q = part.join(',');
        if (shape === 'wide') {
          const r = await api(`https://thumbnails.roblox.com/v1/games/multiget/thumbnails?universeIds=${q}&countPerUniverse=1&defaults=true&size=384x216&format=Png`);
          r.data.forEach((x) => images.set(`${x.universeId}:wide`, x.thumbnails?.[0]?.imageUrl || ''));
        } else {
          const r = await api(`https://thumbnails.roblox.com/v1/games/icons?universeIds=${q}&size=256x256&format=Png`);
          r.data.forEach((x) => images.set(`${x.targetId}:square`, x.imageUrl || ''));
        }
        cacheSoon();
        schedule();
      } catch (e) { log('warn', 'images', e); }
      let soonest = 0;
      part.forEach((u) => {
        const key = `${u}:${shape}`;
        imagePending.delete(key);
        if (images.get(key)) return imageMiss.delete(key);
        const tries = (imageMiss.get(key)?.tries || 0) + 1;
        const delay = RETRY_IN[tries - 1];
        imageMiss.set(key, { tries, after: Date.now() + (delay || 0) * 1000 });
        if (delay) soonest = soonest ? Math.min(soonest, delay) : delay;
      });
      if (soonest) setTimeout(schedule, soonest * 1000 + 200);
    }
  }

  /* ═════════ Launching ═════════ */
  function launch(method, args, query) {
    let L = null;
    try { L = unsafeWindow.Roblox?.GameLauncher; } catch { /* no access to the page context */ }
    if (L?.[method]) L[method](...args);
    else location.href = `roblox://experiences/start?${query}`;
  }
  const markPlayed = (uid) => { lastPlayed[uid] = Date.now(); write('lastPlayed', lastPlayed); notePlayed(uid); };

  /* ═════════ Styles ═════════ */
  const style = document.createElement('style');
  document.documentElement.append(style);
  const palette = () => (cfg.theme === 'custom' ? [cfg.cBg, cfg.cSoft, cfg.cText, cfg.cMute, null] : THEMES[cfg.theme]);
  function themeCss() {
    const p = palette();
    if (!p) return '';
    const [bg, soft, text, mute, , acc] = p;
    return `html { background:${bg} !important; }
    ${acc && !cfg.ownAccent ? `body, body.dark-theme, body.light-theme { --r2-acc:${acc}; }` : ''}
    body, body.dark-theme, body.light-theme { --r2-bg:${bg}; --r2-soft:${soft}; --r2-hover:color-mix(in srgb, ${soft} 85%, ${text}); --r2-text:${text}; --r2-mute:${mute}; --r2-line:color-mix(in srgb, ${text} 15%, transparent); }
    body, #wrap, #container-main, #content, #header .container-fluid, #header .navbar, #left-navigation-container, footer.container-footer, .section-content { background-color:${bg} !important; }
    body, #header a, h1, h2, h3, h4, h5, .game-card-name, .game-name-title { color:${text} !important; }
    #header .input-field, #header .form-control, #header .input-group { background-color:${soft} !important; color:${text} !important; }`;
  }
  let wasDark = null;
  // switch native Roblox components together with the theme
  function applyThemeClass() {
    if (!document.body) return;
    wasDark ??= document.body.classList.contains('dark-theme');
    const p = palette();
    let dark = p ? p[4] : wasDark;
    if (dark === null) dark = parseInt(cfg.cBg.slice(1, 3), 16) * 0.3 + parseInt(cfg.cBg.slice(3, 5), 16) * 0.6 + parseInt(cfg.cBg.slice(5, 7), 16) * 0.1 < 128;
    const c = document.body.classList;
    if (c.contains('dark-theme') !== dark) c.toggle('dark-theme', dark);
    if (c.contains('light-theme') === dark) c.toggle('light-theme', !dark);
  }
  function applyStyle() {
    const css = `
  :root { --r2-bg:#fff; --r2-soft:#1b25450f; --r2-hover:#1b25451f; --r2-text:#202227; --r2-mute:#62666f; --r2-line:#1b25451f; --r2-acc:${cfg.accent}; --r2-on:#00a85a; }
  body.dark-theme { --r2-bg:#191b1f; --r2-soft:#d0d9fb1f; --r2-hover:#d0d9fb33; --r2-text:#f7f7f8; --r2-mute:#bcbec8; --r2-line:#d0d9fb26; }
  ${themeCss()}
  .r2, .r2 *, .r2 *::before, .r2 *::after { box-sizing:border-box; }
  .r2 [hidden], .r2[hidden] { display:none !important; }
  .r2 { color:var(--r2-text); font-size:${cfg.fontSize}px; line-height:1.35; }
  .r2 h2, .r2 h3 { margin:0; padding:0; color:inherit; line-height:1.3; float:none; }
  .r2 h2 { font-size:20px; } .r2 h3 { font-size:17px; }
  .r2 a { color:inherit; text-decoration:none; }
  .r2 button, .r2 select, .r2 input, .r2 textarea { box-shadow:none; font:inherit; color:inherit; margin:0; line-height:1.3; }
  .r2 button, .r2 select, .r2 input:not([type=checkbox]):not([type=color]):not([type=range]), .r2 textarea { background:var(--r2-soft); border:1px solid transparent; border-radius:8px; padding:7px 11px; }
  .r2 button { min-height:36px; font-weight:600; cursor:pointer; white-space:nowrap; display:inline-flex; align-items:center; justify-content:center; gap:6px; }
  .r2 button:hover { background:var(--r2-hover); }
  .r2 button.r2-primary { background:var(--r2-acc); color:#fff; }
  .r2 button[aria-pressed="true"] { border-color:var(--r2-acc); }
  .r2 input[type=search], .r2 textarea { box-sizing:border-box !important; max-width:100% !important; }
  .r2 :focus-visible { outline:2px solid var(--r2-acc); outline-offset:1px; }

  ${cfg.hideSidebar && (isHome() || cfg.sidebarAll) ? `#left-navigation-container, #header-menu-icon .menu-button { display:none !important; }
  .wrap, #wrap #container-main, #wrap footer.container-footer { margin-left:0 !important; }
  #wrap #container-main { box-sizing:border-box; width:100% !important; max-width:100% !important; padding-left:24px; padding-right:24px; }` : ''}
  ${isHome() ? `#container-main #content, #HomeContainer { width:100% !important; max-width:${cfg.maxWidth ? cfg.maxWidth + 'px' : 'none'} !important; margin:0 auto !important; float:none !important; }` : ''}
  #HomeContainer > .section, .friend-carousel-container { display:none !important; }
  ${cfg.hideChat ? '#chat-container { display:none !important; }' : ''}
  ${cfg.hideAccountBanner ? '.r2-account { display:none !important; }' : ''}
  body { padding-bottom:110px; }
  ${cfg.hideFooter ? 'footer.container-footer { display:none !important; }' : ''}
  ${[['hideCharts', '#header .rbx-navbar a[href*="/charts"], #header .rbx-navbar a[href*="/discover"]'], ['hideMarket', '#header .rbx-navbar a[href*="/catalog"]'],
    ['hideCreate', '#header .rbx-navbar a[href*="create.roblox.com"], #header .rbx-navbar a[href*="/develop"]'], ['hideRobuxLink', '#header .rbx-navbar a[href*="/upgrades/robux"]'],
    ['hideBell', '#navbar-stream'], ['hideRobux', '#navbar-robux']].filter(([k]) => cfg[k]).map(([, q]) => `${q} { display:none !important; }`).join('\n')}
  ${cfg.styleRpo ? `body { --rpo-priv-bg:#4a4e58; --rpo-priv-hover-bg:#5a5f6b; --rpo-priv-color:#fff; --rpo-priv-avail-bg:var(--r2-acc); --rpo-btn-radius:${cfg.radius}px; --rpo-btn-height:36px; --rpo-toast-bg:var(--r2-bg); --rpo-toast-info:var(--r2-acc); }` : ''}
  ${cfg.animations ? '.r2-thumb img { transition:filter .15s; } .r2-card:hover .r2-thumb img { filter:brightness(1.08); } .r2-pop { animation:r2-in .12s ease-out; } @keyframes r2-in { from { opacity:0; transform:scale(.97); } }' : ''}
  .r2-badges { position:absolute; left:4px; top:4px; z-index:1; padding:1px 6px; border-radius:6px; background:#000b; color:#fff; font:600 11px/1.6 inherit; pointer-events:none; }
  .r2-dim { opacity:.25; }
  .r2-gamebar { display:flex; gap:8px; flex-wrap:wrap; margin:8px 0; width:100%; clear:both; }
  .r2-palette { align-items:flex-start; padding-top:12vh; }
  .r2-palette .r2-dialog { padding:8px; gap:6px; }
  .r2-palette input { width:100%; }
  .r2-results { overflow-y:auto; max-height:50vh; }
  .r2 .r2-results a { display:flex; justify-content:space-between; gap:12px; padding:8px 10px; border-radius:8px; }
  .r2-results a.on, .r2-results a:hover { background:var(--r2-soft); }
  .r2-results small { color:var(--r2-mute); }
  /* native blocks stay in the DOM as a data source and for lazy loading */
  .r2-source { visibility:hidden !important; width:100% !important; max-width:100% !important; height:1px !important; min-height:0 !important; overflow:hidden !important; margin:0 !important; padding:0 !important; }

  @media (min-width:1200px) { ${cfg.centerSearch ? `
    #header .container-fluid { display:flex !important; align-items:center; position:relative; height:100%; }
    #header .rbx-navbar-header, #header .rbx-navbar-right, #header ul.rbx-navbar { display:flex !important; align-items:center; height:100%; margin-top:0 !important; margin-bottom:0 !important; }
    #header .rbx-navbar-header { float:none; flex:none; width:auto !important; }
    #header ul.rbx-navbar.hidden-xs { float:none; flex:none; width:auto !important; margin:0 auto 0 12px !important; display:flex !important; }
    #header ul.rbx-navbar.hidden-md { display:none !important; }
    #header .navbar-search { position:absolute !important; left:0; right:0; top:0; bottom:0; margin:auto !important; height:fit-content; transform:none !important; width:min(520px, 32vw) !important; padding:0 !important; float:none; }
    #header .rbx-navbar-right { float:none; flex:none; margin-left:auto !important; width:auto !important; }` : ''} }
  #header .rbx-navbar-icon-group { display:flex !important; align-items:center; }
  ${cfg.robuxByProfile ? `#header .rbx-navbar-icon-group > li { order:5; } #header .rbx-navbar-icon-group > li.age-bracket-label { order:1; }
  #header .rbx-navbar-icon-group > #navbar-robux { order:2; margin-right:8px; } #header .rbx-navbar-icon-group > #navbar-stream { order:3; }` : ''}
  ${cfg.showUsername ? `#header .age-bracket-label-username { display:none !important; }
  .r2-user { display:inline-flex; flex-direction:column; line-height:1.15; margin-left:6px; text-align:left; font-size:14px; max-width:160px; }
  .r2-user span, .r2-user small { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .r2-user small { font-size:11px; opacity:.65; }` : '.r2-user { display:none; }'}
  ${cfg.logoMenu ? '#nav-logo-link::after { content:""; display:inline-block; vertical-align:middle; margin-left:6px; border:4px solid transparent; border-top-color:currentColor; transform:translateY(2px); opacity:.5; }' : ''}

  .r2-root { display:flex; flex-direction:column; gap:28px; width:100%; min-width:0; padding-top:8px; }
  .r2-sec { min-width:0; }
  .r2-head { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:12px; }
  .r2-head h2 { margin-right:8px; }
  .r2-shelf { display:flex; gap:${cfg.gap}px; overflow-x:auto; padding-bottom:10px; scrollbar-width:thin; }
  .r2-shelf > .r2-card { flex:0 0 ${cfg.shelfShape === 'wide' ? cfg.shelfSize * 1.7 : cfg.shelfSize}px; }
  .r2-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(min(${cfg.gridSize}px,100%), 1fr)); gap:${cfg.gap + 4}px ${cfg.gap}px; }
  .r2-card { min-width:0; display:block; }
  .r2-thumb { position:relative; display:block; border-radius:${cfg.radius}px; overflow:hidden; background:var(--r2-soft); aspect-ratio:1; }
  .r2-thumb.wide { aspect-ratio:16/9; }
  .r2-thumb > img { display:block; position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
  .r2-name { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:${cfg.titleLines}; overflow:hidden; margin-top:6px; font-weight:600; overflow-wrap:anywhere; height:${cfg.titleLines * 1.35}em; }
  .r2-meta { font-size:12px; color:var(--r2-mute); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; height:1.35em; }
  .r2-meta b { font-weight:600; color:var(--r2-text); }
  .r2-meta span + span { margin-left:10px; }
  .r2-meta .on::before { content:""; display:inline-block; width:7px; height:7px; border-radius:50%; background:var(--r2-on); margin-right:4px; }
  .r2-empty { color:var(--r2-mute); padding:8px 0; }

  .r2-pop { position:absolute; z-index:10000; display:grid; grid-template-columns:minmax(0,11fr) minmax(0,9fr); background:var(--r2-bg); border:1px solid var(--r2-line); border-radius:${cfg.radius + 4}px; box-shadow:0 12px 32px #0006; overflow:hidden; }
  .r2-pop.narrow { grid-template-columns:minmax(0,1fr); }
  .r2-gallery { position:relative; display:block; aspect-ratio:16/9; background:var(--r2-soft); }
  .r2-gallery img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
  .r2-dots { position:absolute; left:8px; right:8px; bottom:6px; display:flex; gap:3px; }
  .r2-dots i { flex:1; height:3px; border-radius:2px; background:#ffffff59; } .r2-dots i.on { background:#fff; }
  .r2-media { position:relative; }
  .r2-main { padding:12px; display:flex; flex-direction:column; gap:8px; }
  .r2-main h3 { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; overflow:hidden; height:2.6em; }
  .r2-actions { display:flex; gap:6px; }
  .r2-actions .r2-primary { flex:1; }
  .r2-side { position:relative; border-left:1px solid var(--r2-line); }
  .narrow .r2-side { border:0; height:220px; }
  .r2-side > div { position:absolute; inset:0; padding:12px; display:flex; flex-direction:column; gap:10px; overflow-y:auto; scrollbar-width:thin; }
  .r2-side > div > * { flex:none; }
  .r2-side dl { display:grid; grid-template-columns:auto 1fr; gap:3px 12px; margin:0; font-size:13px; }
  .r2-side dt { color:var(--r2-mute); font-weight:400; } .r2-side dd { margin:0; }
  .r2-side-unused {  overflow-y:auto; white-space:pre-line; overflow-wrap:anywhere; color:var(--r2-mute); font-size:13px; scrollbar-width:thin; overscroll-behavior:contain; }

  .r2-menu { position:fixed; z-index:100001; min-width:210px; padding:6px; background:var(--r2-bg); border:1px solid var(--r2-line); border-radius:10px; box-shadow:0 10px 28px #0005; }
  .r2-menu a, .r2 .r2-menu button, .r2-menu.r2 button { display:block; width:100%; text-align:left; background:none; border:0; padding:8px 12px; border-radius:6px; font-size:15px; }
  .r2-menu a:hover, .r2-menu.r2 button:hover { background:var(--r2-soft); }

  .r2-dock { position:fixed; ${cfg.dockSide}:16px; bottom:16px; z-index:10001; width:340px; max-width:calc(100vw - 32px); display:flex; flex-direction:column; align-items:${cfg.dockSide === 'left' ? 'flex-start' : 'flex-end'}; gap:8px; pointer-events:none; }
  .r2-dock > * { pointer-events:auto; }
  .r2-panel { width:100%; background:var(--r2-bg); border:1px solid var(--r2-line); border-radius:12px; box-shadow:0 10px 28px #0005; padding:8px; }
  .r2-panel .r2-head { justify-content:space-between; margin:0 0 6px; padding:0 4px; font-weight:600; }
  .r2 .r2-panel input[type=search] { display:block; width:100% !important; height:36px; margin:0 0 6px !important; }
  .r2-list { overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin; }
  .r2-friend { display:flex; align-items:center; gap:8px; padding:5px 4px; border-radius:8px; }
  .r2-friend:hover { background:var(--r2-soft); }
  .r2-friend.off { opacity:.5; } .r2-friend.off:hover { opacity:1; }
  .r2-friend > img { width:36px; height:36px; flex:none; border-radius:50%; background:var(--r2-soft); }
  .r2-who { position:relative; flex:1; min-width:0; display:flex; }
  .r2-who > a { flex:1; min-width:0; }
  .r2 .r2-fab { background:var(--r2-bg); border:1px solid var(--r2-line); min-width:120px; box-shadow:0 2px 10px #0004; }
  .r2 .r2-fab:hover { background:linear-gradient(var(--r2-soft), var(--r2-soft)), var(--r2-bg); }
  .r2-badge { color:#fff; min-width:18px; padding:0 5px; border-radius:9px; background:#d4303f; font-size:12px; text-align:center; }

  .r2-veil { position:fixed; inset:0; z-index:100002; background:#0009; display:flex; align-items:center; justify-content:center; padding:16px; }
  .r2-dialog { width:min(580px,100%); max-height:88vh; display:flex; flex-direction:column; background:var(--r2-bg); border-radius:14px; overflow:hidden; }
  .r2-dialog > header, .r2-dialog > footer { display:flex; flex-wrap:wrap; gap:6px; align-items:center; padding:12px 16px; border-bottom:1px solid var(--r2-line); }
  .r2-dialog > footer { border:0; border-top:1px solid var(--r2-line); justify-content:flex-end; }
  .r2-dialog > header h3 { margin-right:auto; }
  .r2-dialog > section { overflow-y:auto; padding:8px 16px 16px; }
  .r2-row { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:6px 0; margin:0; font-weight:400; }
  .r2-row > select, .r2 .r2-row > input[type=text], .r2 .r2-row > input[type=number] { width:220px; }
  .r2-row input[type=checkbox] { width:18px; height:18px; accent-color:var(--r2-acc); }
  .r2-dialog textarea { width:100%; height:110px; font-size:12px; }
  .r2-toast { position:fixed; left:50%; bottom:24px; transform:translateX(-50%); z-index:100003; max-width:90vw; background:#202227; color:#fff; padding:10px 16px; border-radius:8px; }
  `;
    const looks = { roblox: ['var(--r2-soft)', 'var(--r2-text)', 'transparent'], accent: ['var(--r2-acc)', '#fff', 'transparent'],
      outline: ['transparent', 'var(--r2-text)', 'var(--r2-line)'], white: ['var(--r2-text)', 'var(--r2-bg)', 'transparent'] };
    const buttons = Object.entries(BUTTONS).map(([k, [, sel]]) => {
      const b = btnCfg(k), [bg, color, line] = looks[b.look] || [b.bg, b.color, 'transparent'];
      return `${sel} { background:linear-gradient(${bg}, ${bg}), var(--r2-bg) !important; color:${color} !important; border:1px solid ${line} !important; border-radius:${b.radius}px !important; height:${b.height}px !important; min-height:${b.height}px !important; }`;
    }).join('\n');
    const cardStyles = { flat: '', panel: '.r2-card { background:var(--r2-soft); border-radius:' + (cfg.radius + 4) + 'px; padding:8px; }',
      outline: '.r2-card { border:1px solid var(--r2-line); border-radius:' + (cfg.radius + 4) + 'px; padding:7px; }',
      lift: '.r2-card { transition:transform .15s; } .r2-card:hover { transform:translateY(-4px); } .r2-thumb { box-shadow:0 6px 14px #0006; } .r2-shelf { padding-top:6px; }' };
    const extra = `
  .r2-lists { display:flex; flex-wrap:wrap; gap:6px; align-items:center; }
  .r2 .r2-lists input { width:130px; height:34px; padding:4px 10px; }
  .r2 textarea.r2-note { width:100%; height:64px; flex:none; resize:vertical; font-size:13px; }
  .r2-friend .r2-game { width:36px; height:36px; flex:none; border-radius:6px; object-fit:cover; background:var(--r2-soft); }
  .r2-pop { z-index:10002; }
  .r2-randombox { display:flex; flex-direction:column; gap:8px; align-items:center; max-height:100%; overflow:auto; }
  .r2 .r2-randombox > button { background:var(--r2-bg); }
  .r2-nat-hidden { display:none !important; }
  .r2-nat-meta { white-space:nowrap; }
  .r2-badges { white-space:nowrap; }
  .r2.r2-private { display:flex; width:100%; margin:6px 0; align-items:center; justify-content:center; gap:8px; font-weight:600; cursor:pointer; }
  .r2-gamepanel { clear:both; width:100%; margin:12px 0; padding:14px; border:1px solid var(--r2-line); border-radius:12px; display:grid; gap:12px; }
  .r2-stats { display:grid; grid-template-columns:repeat(auto-fit, minmax(110px,1fr)); gap:8px; }
  .r2-stats div { background:var(--r2-soft); border-radius:8px; padding:8px 10px; } .r2-stats small { display:block; color:var(--r2-mute); } .r2-stats b { font-size:17px; }
  .r2-here { display:flex; flex-wrap:wrap; gap:8px; }
  ${cfg.hideUntilReady && isHome() ? 'html:not(.r2-ready) .game-home-page-container { opacity:0; }' : ''}
  ${cardStyles[cfg.cardStyle] || ''}
  ${buttons}
  html body .r2 button:not(:disabled):hover { filter:brightness(1.18) saturate(1.2); box-shadow:inset 0 0 0 2px var(--r2-acc) !important; }
  html body .r2 button.r2-title:hover { box-shadow:none !important; filter:none; color:var(--r2-acc) !important; }
  .r2 .r2-title { background:none; border:0; padding:0; min-height:0; font-size:20px; }
  .r2 .r2-head .r2-expand { margin-left:auto; padding:6px 9px; }
  .r2-hidebar { display:flex; flex-wrap:wrap; gap:6px; align-items:center; color:var(--r2-mute); }
  .r2-marks { display:flex; align-items:center; gap:4px; height:20px; margin-top:5px; overflow:hidden; }
  .r2-thumb > .r2-marks { position:absolute; left:5px; bottom:5px; margin:0; z-index:1; }
  .r2-m { display:inline-flex; align-items:center; height:20px; padding:0 4px; border-radius:6px; background:var(--r2-soft); color:var(--r2-mute); font-style:normal; font-size:11px; font-weight:600; }
  .r2-thumb .r2-m { background:#000c; color:#fff; }
  .r2-m svg { width:13px; height:13px; }
  .r2-m-fav { color:#f5b301 !important; } .r2-m-fav svg { fill:currentColor; }
  .r2-m-liked { color:var(--r2-on) !important; } .r2-m-disliked { color:#e5484d !important; }
  .r2-m-mark, .r2-m-new { background:var(--r2-acc) !important; color:#fff !important; }
  .r2-marks img { width:20px; height:20px; border-radius:50%; border:2px solid var(--r2-on); cursor:pointer; }
  .r2-full > button { margin-top:16px; }
  .r2-badgerow { display:flex; gap:8px; align-items:center; }
  .r2-badgerow img { width:36px; height:36px; flex:none; border-radius:50%; }
  .r2-badgerow span { min-width:0; } .r2-badgerow b, .r2-badgerow small { display:block; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
  .r2-badgerow small { color:var(--r2-mute); font-size:12px; } .r2-badgerow.off { opacity:.5; }
  .r2-side .r2-tab[data-tab="badges"] { flex:0 0 auto; }
  .r2-side [data-show="badges"] > .r2-tab[data-tab="badges"] { display:flex; }
  .r2-dialog > nav { display:flex; flex-wrap:wrap; gap:4px; padding:8px 16px; border-bottom:1px solid var(--r2-line); }
  .r2-dialog { height:min(640px,88vh); } .r2-dialog > section { flex:1; }
  .r2-palette .r2-dialog { height:auto; }
  .r2-friend a span, .r2-friend a small { display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .r2-friend small { font-size:12px; color:var(--r2-mute); } .r2-friend.game small { color:var(--r2-on); }
  html body .r2 button[aria-pressed="true"][aria-pressed] { background:var(--r2-acc) !important; color:#fff !important; border-color:var(--r2-acc) !important; }
  .r2-toast { display:flex; align-items:center; gap:12px; }
  .r2 .r2-toast button, .r2-toast.r2 button { background:#ffffff26; color:#fff; min-height:28px; padding:3px 10px; }
  .r2-thumb { outline:2px solid transparent; outline-offset:-2px; }
  .r2-card:hover .r2-thumb, .r2-card.r2-active .r2-thumb { outline-color:var(--r2-acc); }
  .r2-card:hover .r2-name { color:var(--r2-acc); }
  .r2-pop { min-height:400px; }
  .r2-pop.narrow { min-height:0; }
  .r2-media { display:flex; flex-direction:column; }
  .r2-main { flex:1; }
  .r2-actions { margin-top:auto; }
  .r2-pop a.r2-link, .r2-pop h3 a { color:inherit; }
  .r2-pop dd a { color:var(--r2-acc); } .r2-pop a:hover { text-decoration:underline; }
  .r2-tabs { display:flex; flex-wrap:wrap; gap:2px; border-bottom:1px solid var(--r2-line); }
  .r2-side > div { overflow-x:hidden !important; }
  .r2-statrow { display:flex; justify-content:space-between; align-items:center; gap:8px; } .r2-statrow > div:first-child { min-width:0; }
  .r2-votes { display:flex; gap:6px; flex:none; }
  .r2 .r2-tabs button { background:none; border:0; border-bottom:2px solid transparent; border-radius:0; min-height:30px; padding:4px 6px; font-size:13px; color:var(--r2-mute); }
  .r2 .r2-tabs button[aria-selected="true"] { color:var(--r2-text); border-bottom-color:var(--r2-acc); }
  .r2-side .r2-tab { display:none; flex-direction:column; gap:10px; flex:1 0 auto; }
  .r2-side [data-show="about"] > .r2-tab[data-tab="about"], .r2-side [data-show="lists"] > .r2-tab[data-tab="lists"] { display:flex; }
  .r2-tab .r2-desc { flex:1 0 110px; height:110px; min-height:0; overflow-y:auto; white-space:pre-line; overflow-wrap:anywhere; color:var(--r2-mute); font-size:13px; scrollbar-width:thin; }
  .r2-side .r2-tab textarea.r2-note { flex:1 0 90px; }
  .r2-ctx { position:fixed; z-index:100004; min-width:210px; max-width:280px; max-height:80vh; overflow-y:auto; padding:5px; background:var(--r2-bg); border:1px solid var(--r2-line); border-radius:10px; box-shadow:0 10px 28px #0008; }
  .r2-ctx.r2 button { display:flex; justify-content:flex-start; width:100%; background:none; border:0; border-radius:6px; padding:7px 10px; font-weight:500; min-height:32px; overflow:hidden; text-overflow:ellipsis; }
  .r2-ctx.r2 button:hover, .r2-ctx.r2 button:focus-visible { background:var(--r2-soft); }
  .r2-ctx.r2 button.on::after { content:"✓"; margin-left:auto; color:var(--r2-acc); }
  .r2-friend a span svg { width:12px; height:12px; margin-left:5px; vertical-align:-1px; opacity:.7; }
  ${cfg.animations ? `
  .r2-thumb img { transition:transform .25s, filter .15s; } .r2-card:hover .r2-thumb > img, .r2-card.r2-active .r2-thumb > img { transform:scale(1.06); }
  .r2-thumb, .r2-name { transition:outline-color .15s, color .15s; }
  .r2 button { transition:background .15s, border-color .15s, color .15s, transform .08s; } .r2 button:active { transform:scale(.94); }
  .r2-friend { transition:background .15s, opacity .15s, transform .15s; } .r2-friend:hover { transform:translateX(-2px); }
  .r2-panel, .r2-ctx, .r2-toast, .r2-tab { animation:r2-up .16s ease-out; }
  .r2 button.r2-bump { animation:r2-bump .35s ease-out; }
  @keyframes r2-up { from { opacity:0; margin-top:8px; } }
  @keyframes r2-bump { 40% { transform:scale(1.25); } }
  @media (prefers-reduced-motion: reduce) { .r2, .r2 * { animation:none !important; transition:none !important; } }` : ''}`;
    const full = css + extra + (cfg.systemFont ? '\nbody, body * { font-family:system-ui, "Segoe UI", sans-serif !important; }' : '') + '\n' + cfg.customCss;
    if (style) style.textContent = full;
    applyThemeClass();
  }

  /* ═════════ Header ═════════ */
  const navLabel = (e) => e.textContent.replace(/\s+/g, ' ').replace(/\s*\d+\+?$/, '').trim();
  function navItems() {
    const found = new Map();
    for (const e of $$('#left-navigation-container a, #left-navigation-container button')) {
      const label = navLabel(e), href = e.getAttribute('href') || '';
      if (!label || label.length > 40 || /\/home\b/.test(href) || /\/games\/\d+/.test(href) || href === '#') continue;
      if (e.tagName === 'A' && !href) continue;
      found.set(label, [label, href]);
    }
    if (found.size < 3) return read('navItems', MENU_ITEMS);
    const list = [...found.values()];
    if (JSON.stringify(list) !== JSON.stringify(read('navItems', null))) write('navItems', list);
    return list;
  }
  let menu;
  function initHeader() {
    const label = $('#header .age-bracket-label a');
    if (label && me && !$('.r2-user', label)) {
      label.append(el('span', 'r2-user', `<span>${esc(userMeta.displayname)}</span><small>@${esc(userMeta.name)}</small>`));
    }
    const logo = $('#nav-logo-link');
    if (!logo || logo.dataset.r2) return;
    logo.dataset.r2 = 1;
    menu = el('nav', 'r2 r2-menu');
    menu.hidden = true;
    document.body.append(menu);
    let timer;
    const show = () => {
      if (!cfg.logoMenu) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        setHtml(menu, navItems().filter(([t]) => !cfg.menuHidden.includes(t))
          .map(([t, h]) => (h ? `<a href="${esc(h)}">${esc(t)}</a>` : `<button type="button">${esc(t)}</button>`)).join(''));
        const r = logo.getBoundingClientRect();
        menu.style.left = `${r.left}px`;
        menu.style.top = `${r.bottom + 2}px`;
        menu.hidden = false;
      }, menu.hidden ? 150 : 0);
    };
    const hide = () => { clearTimeout(timer); timer = setTimeout(() => (menu.hidden = true), 300); };
    [logo, menu].forEach((n) => {
      ['mouseenter', 'focusin'].forEach((e) => n.addEventListener(e, show));
      ['mouseleave', 'focusout'].forEach((e) => n.addEventListener(e, hide));
    });
    menu.addEventListener('click', (e) => {
      if (e.target.tagName !== 'BUTTON') return;
      const native = $$('#left-navigation-container button').find((b) => navLabel(b) === e.target.textContent);
      if (native) native.click();
      else toast(t('Roblox opens this item only from the sidebar. Turn the sidebar on in settings.'));
    });
  }

  /* ═════════ Data sources on the page ═════════ */
  let flow, root;
  const source = { continue: [], recommended: [], standout: [] };
  function scanCard(card) {
    const a = $('a.game-card-link', card);
    if (!a) return null;
    const url = new URL(a.href, location.origin);
    const uid = url.searchParams.get('universeId') || $('[data-universe-id]', card)?.dataset.universeId;
    const pid = url.pathname.match(/games\/(\d+)/)?.[1];
    if (!uid || !pid) return null;
    const src = $('img', card)?.src || '';
    if (src.includes('/384/216/')) images.set(`${uid}:wide`, src);
    else if (/\/(150\/150|256\/256)\//.test(src)) images.set(`${uid}:square`, src);
    return { uid, pid, name: $('.game-card-name', card)?.textContent.trim() || '', native: card };
  }
  function scan() {
    const first = $('#HomeContainer [data-testid="home-page-game-grid"], #HomeContainer .game-sort-carousel-wrapper');
    if (!first) return false;
    flow = first.parentElement;
    Object.values(source).forEach((a) => (a.length = 0));
    const seen = { continue: new Set(), recommended: new Set(), standout: new Set() };
    for (const block of flow.children) {
      if (block === root) continue;
      let kind = null;
      if (block.matches('[data-testid="home-page-game-grid"]')) kind = 'recommended';
      else if (block.matches('.game-sort-carousel-wrapper')) {
        const link = $('a[href*="/charts/"]', block)?.getAttribute('href') || '';
        const title = $('[data-testid="text-icon-row-text"]', block)?.textContent.trim() || '';
        if (/\/Favorites/i.test(link) || /^favorites/i.test(title)) kind = 'skip';
        else kind = /\/Continue/i.test(link) || /^continue/i.test(title) ? 'continue' : 'standout';
      } else if ($('.foundation-web-feedback-banner', block)) block.classList.add('r2-account');
      if (!kind) continue;
      block.classList.add('r2-source');
      if (kind === 'skip') continue;
      for (const c of $$('.game-card-container', block)) {
        const g = scanCard(c);
        if (g && !seen[kind].has(g.uid)) { seen[kind].add(g.uid); source[kind].push(g); }
      }
    }
    return true;
  }

  /* ═════════ Cards ═════════ */
  const cards = new Map(); // "section:uid" -> element
  const friendsIn = (uid) => friends.filter((f) => f.type === 2 && String(f.uid) === uid);
  function rating(g) {
    const up = g?.votes?.upVotes || 0, total = up + (g?.votes?.downVotes || 0);
    return { pct: total ? Math.round((up / total) * 100) : null, total };
  }
  function statLines(g) {
    if (!g) return ['', ''];
    const r = rating(g);
    return [
      [cfg.statPlaying && `<span class="on" title="${t('Playing now')}"><b>${num(g.playing)}</b></span>`,
        (cfg.statRating || cfg.statVotes) && `<span title="${t('Approval and number of ratings')}">${cfg.statRating ? `<b>${r.pct ?? '—'}%</b> ` : ''}${cfg.statVotes ? `(${num(r.total)})` : ''}</span>`],
      [cfg.statVisits && `<span>${t('{n} visits', { n: num(g.visits) })}</span>`],
    ].map((l) => l.filter(Boolean).join(''));
  }
  function marksHtml(section, item, g) {
    const m = marksOf(item.uid), chip = (kind, title, body) => `<i class="r2-m r2-m-${kind}" title="${esc(title)}">${body}</i>`;
    const updated = ['favorites', 'bookmarks'].includes(section) && g && Date.now() - new Date(g.updated) < cfg.updatedDays * 864e5;
    return (m.played && cfg.markPlayedOn ? chip('played', t('Played'), icon('check')) : '') +
      (m.fav && cfg.markFavOn && section !== 'favorites' ? chip('fav', t('Favorite'), icon('star')) : '') +
      (m.liked && cfg.markLikedOn ? chip('liked', t('Liked'), icon('up')) : '') +
      (m.disliked && cfg.markDislikedOn ? chip('disliked', t('Disliked'), icon('down')) : '') +
      (bookmarks[item.uid] && section !== 'bookmarks' ? chip('mark', t('Bookmarked'), icon('mark')) : '') +
      (notes[`g:${item.uid}`] ? chip('note', notes[`g:${item.uid}`], icon('pen')) : '') +
      (updated ? chip('new', t('Updated'), t('Updated')) : '') +
      (cfg.friendsOnCards ? friendsIn(item.uid).slice(0, 4).map((f) => `<img data-profile="${f.id}" src="${esc(f.avatar)}" alt="" title="${esc(t('{name} is playing', { name: f.name }))}">`).join('') : '');
  }
  function card(section, item, shape, prefix = '') {
    const key = `${prefix}${section}:${item.uid}`;
    let c = cards.get(key);
    if (!c) {
      c = el('a', 'r2-card', '<span class="r2-thumb"><img alt="" loading="lazy"></span><span class="r2-marks"></span><span class="r2-name"></span><div class="r2-meta"></div><div class="r2-meta"></div>');
      cards.set(key, c);
      c.r2 = item;
      seenCards.observe(c);
    }
    c.r2 = item;
    c.href = `/games/${+item.pid}`;
    const g = games.get(item.uid);
    const thumb = c.firstChild, img = $('img', thumb), name = $('.r2-name', c);
    thumb.classList.toggle('wide', shape === 'wide');
    const url = images.get(`${item.uid}:${shape}`);
    if (url && img.getAttribute('src') !== url) img.src = url;
    if (!url) img.removeAttribute('src');
    const full = g?.name || item.name || t('Game');
    const title = cleanText(full);
    if (name.textContent !== title) name.textContent = title;
    name.title = full;
    const lines = statLines(g);
    $$('.r2-meta', c).forEach((m, i) => { setHtml(m, lines[i]); m.hidden = i === 0 ? !(cfg.statPlaying || cfg.statRating || cfg.statVotes) : !cfg.statVisits; });
    const marks = $('.r2-marks', c);
    setHtml(marks, marksHtml(section, item, g));
    if (cfg.marksPos === 'over') { if (marks.parentElement !== thumb) thumb.append(marks); }
    else if (marks.parentElement !== c) thumb.after(marks);
    return c;
  }

  /* ═════════ Sections ═════════ */
  let favError = false, markTag = '', limit = 60;
  const sections = {};
  const tagList = () => cfg.lists || (cfg.tags || t('Play later, With friends, Top')).split(',').map((s) => s.trim()).filter(Boolean);
  const listsHtml = (uid) => {
    const b = bookmarks[uid];
    return b ? tagList().map((t) => `<button type="button" data-list="${esc(t)}" aria-pressed="${b.lists.includes(t)}">${esc(t)}</button>`).join('') +
      `<input type="text" data-newlist placeholder="${t('New list')}" aria-label="${t('New list, press Enter to create')}">` : '';
  };
  function toggleMark(uid, pid) {
    if (bookmarks[uid]) delete bookmarks[uid];
    else bookmarks[uid] = { pid, lists: [], added: Date.now() };
    write('bookmarks', bookmarks);
    schedule();
  }
  function bindLists(box, uid) {
    const draw = () => { box.innerHTML = listsHtml(uid); box.hidden = !bookmarks[uid]; };
    const add = (name, on) => {
      const l = bookmarks[uid].lists;
      bookmarks[uid].lists = on ? [...new Set([...l, name])] : l.filter((x) => x !== name);
      toast(on ? t('Added to “{name}”', { name }) : t('Removed from “{name}”', { name }));
      write('bookmarks', bookmarks);
      draw();
      schedule();
    };
    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-list]');
      if (b) add(b.dataset.list, !bookmarks[uid].lists.includes(b.dataset.list));
    });
    box.addEventListener('keydown', (e) => {
      const name = e.target.value?.replace(/,/g, ' ').trim();
      if (e.key !== 'Enter' || !e.target.matches('[data-newlist]') || !name) return;
      cfg.lists = [...new Set([...tagList(), name])];
      write('cfg', cfg);
      add(name, true);
    });
    draw();
    return draw;
  }
  function playRandom(uids) {
    const ready = uids.filter((u) => games.get(u)?.rootPlaceId || bookmarks[u]?.pid);
    if (!ready.length) return toast(t('Games are still loading, try again in a few seconds.'));
    const others = ready.length > 1 ? ready.filter((u) => u !== popCard?.r2.uid) : ready;
    const uid = others[Math.floor(Math.random() * others.length)];
    const anchor = el('div');
    anchor.r2 = { uid, pid: games.get(uid)?.rootPlaceId || bookmarks[uid].pid, name: games.get(uid)?.name || '' };
    openPop(anchor, () => playRandom(uids));
  }
  function initDrag(body) {
    let from = null;
    body.addEventListener('dragstart', (e) => { from = e.target.closest('.r2-card')?.r2.uid; closePop(); });
    body.addEventListener('dragover', (e) => e.preventDefault());
    body.addEventListener('drop', (e) => {
      e.preventDefault();
      const to = e.target.closest('.r2-card')?.r2.uid;
      if (!from || !to || from === to) return;
      const order = Object.keys(bookmarks).sort((a, b) => bookmarks[b].added - bookmarks[a].added);
      const index = order.indexOf(to);
      order.splice(order.indexOf(from), 1);
      order.splice(index, 0, from);
      order.forEach((u, i) => (bookmarks[u].added = order.length - i));
      write('bookmarks', bookmarks);
      schedule();
    });
  }
  const titleHtml = (key) => `<h2><button type="button" class="r2-title" data-open="${key}">${SECTION_NAMES[key]} ›</button></h2>`;
  function section(key) {
    if (sections[key]) return sections[key];
    const s = el('section', 'r2-sec', `<div class="r2-head"></div><div class="${key === 'recommended' ? 'r2-grid' : 'r2-shelf'}"></div>`);
    const head = s.firstChild, body = s.lastChild;
    head.innerHTML = `${titleHtml(key)}<button type="button" class="r2-expand" data-open="${key}" title="${t('Open full page')}" aria-label="${t('Open full page')}">${icon('expand')}</button>`;
    head.addEventListener('click', (e) => { if (e.target.closest('[data-open]')) openFull(key); });
    if (key === 'bookmarks') {
      head.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.dataset.open) return;
        if (b.dataset.random !== undefined) return playRandom([...body.children].map((c) => c.r2?.uid).filter(Boolean));
        markTag = b.dataset.tag;
        schedule();
      });
      initDrag(body);
    }
    if (key === 'favorites') {
      head.lastChild.insertAdjacentHTML('beforebegin', `<button type="button" data-random>${t('Random game')}</button>`);
      $('[data-random]', head).onclick = () => playRandom(favorites);
    }
    if (key === 'recommended') initFilters(s);
    if (key !== 'recommended') {
      body.addEventListener('wheel', (e) => {
        if (!cfg.wheelScroll || body.scrollWidth <= body.clientWidth || e.shiftKey) return;
        e.preventDefault();
        body.scrollLeft += e.deltaY;
      }, { passive: false });
    }
    return (sections[key] = s);
  }
  function initFilters(s) {
    const sel = (key, label, opts) => `<select data-f="${key}" aria-label="${label}">${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>`;
    s.firstChild.lastChild.insertAdjacentHTML('beforebegin',
      `<input type="search" data-f="text" placeholder="${t('Game name')}" aria-label="${t('Filter by name')}">` +
      sel('genre', t('Genre'), [['', t('Any genre')]]) +
      sel('rating', t('Rating'), [[0, t('Any rating')], ...[70, 80, 90].map((n) => [n, t('{n}% and up', { n })])]) +
      sel('online', t('Players online'), [[0, t('Any player count')], ...[100, 1000, 10000].map((n) => [n, t('{n}+', { n: num(n) })])]) +
      sel('days', t('Last update'), [[0, t('Updated any time')], [7, t('past week')], [30, t('past month')], [180, t('past 6 months')]]));
    $$('[data-f]', s).forEach((f) => {
      f.value = filters[f.dataset.f];
      f.addEventListener('input', () => {
        const k = f.dataset.f;
        filters[k] = ['genre', 'text'].includes(k) ? f.value : +f.value;
        write('filters', filters);
        limit = 60;
        schedule();
      });
    });
    const hide = el('span', 'r2-hidebar', `<span>${t('Hide:')}</span>` + [['played', t('Played')], ['fav', t('Favorite')], ['liked', t('Liked')], ['disliked', t('Disliked')]]
      .map(([k, n]) => `<button type="button" data-hidemark="${k}" aria-pressed="${!!filters.hide?.[k]}">${n}</button>`).join(''));
    hide.onclick = (e) => {
      const b = e.target.closest('[data-hidemark]');
      if (!b) return;
      filters.hide = { ...filters.hide, [b.dataset.hidemark]: !filters.hide?.[b.dataset.hidemark] };
      b.setAttribute('aria-pressed', filters.hide[b.dataset.hidemark]);
      write('filters', filters);
      schedule();
    };
    s.firstChild.lastChild.before(hide);
    const more = el('button', '', t('Show more'));
    more.type = 'button';
    more.style.marginTop = '16px';
    more.onclick = () => { limit += 60; schedule(); };
    s.append(more);
  }
  const hiddenByMark = (uid) => { const m = marksOf(uid); return Object.entries(filters.hide || {}).some(([k, on]) => on && m[k]); };
  function passes(item) {
    const g = games.get(item.uid);
    if (hidden[item.uid] || hiddenByMark(item.uid)) return false;
    if (filters.text && !(g?.name || item.name).toLowerCase().includes(filters.text.toLowerCase())) return false;
    if (!(filters.genre || filters.rating || filters.online || filters.days)) return true;
    return !!g && (!filters.genre || g.genre_l1 === filters.genre) &&
      (!filters.rating || rating(g).pct >= filters.rating) &&
      (!filters.online || g.playing >= filters.online) &&
      (!filters.days || Date.now() - new Date(g.updated) <= filters.days * 864e5);
  }
  const bare = (uid) => ({ uid, pid: games.get(uid)?.rootPlaceId || bookmarks[uid]?.pid, name: '' });

  function render() {
    if (!scan()) return;
    if (root && root.parentElement !== flow) root.remove();
    if (!root?.isConnected) {
      root = el('div', 'r2 r2-root');
      flow.insertBefore(root, $(':scope > .r2-source', flow));
    }
    const together = new Map();
    friends.filter((f) => f.type === 2 && f.uid && f.pid).forEach((f) => {
      const uid = String(f.uid), entry = together.get(uid) || { uid, pid: f.pid, name: '', count: 0 };
      entry.count++;
      together.set(uid, entry);
    });
    const items = {
      now: [...together.values()].sort((a, b) => b.count - a.count),
      continue: source.continue,
      favorites: favorites.map(bare),
      bookmarks: Object.keys(bookmarks).filter((u) => !markTag || bookmarks[u].lists.includes(markTag))
        .sort((a, b) => bookmarks[b].added - bookmarks[a].added).map(bare),
      recommended: source.recommended.filter(passes),
      standout: source.standout.filter((i) => !hidden[i.uid] && !hiddenByMark(i.uid)),
    };
    const visible = [], need = [];
    source.continue.forEach((i) => notePlayed(i.uid));
    lastLists = items;
    const full = items[fullKey()] && fullKey();
    if (full) {
      const shown = renderFull(full, items[full]);
      setChildren(root, [fullView]);
      document.documentElement.classList.add('r2-ready');
      fetchGames((fullSort === 'default' ? shown : items[full]).map((i) => i.uid));
      return fetchImages(shown.map((i) => i.uid), cfg.gridShape);
    }
    for (const key of cfg.order) {
      if (cfg.off.includes(key)) continue;
      if (key === 'sponsor') {
        const img = $('#left-navigation-container a[href*="/games/"] img');
        if (img) {
          sections.sponsor ||= el('section', 'r2-sec',
            `<div class="r2-head"><h2>${t('Roblox Sponsored')}</h2></div><a href="${esc(img.closest('a').getAttribute('href'))}"><img style="max-width:min(360px,100%);border-radius:10px" alt="${esc(img.alt)}" src="${esc(img.src)}"></a>`);
          visible.push(sections.sponsor);
        }
        continue;
      }
      const list = items[key];
      const empty = !list.length;
      if (empty && (key === 'continue' || key === 'now' || key === 'standout' || (key === 'bookmarks' && !Object.keys(bookmarks).length) || (key === 'favorites' && !favError))) continue;
      const s = section(key), body = s.children[1];
      const shape = key === 'recommended' ? cfg.gridShape : cfg.shelfShape;
      const shown = key === 'recommended' ? list.slice(0, limit) : list;
      if (key === 'bookmarks') {
        const head = s.firstChild;
        setHtml(head, `${titleHtml('bookmarks')}${['', ...tagList()].map((tag) => `<button type="button" data-tag="${esc(tag)}" aria-pressed="${markTag === tag}">${esc(tag) || t('All')}</button>`).join('')}<button type="button" data-random>${t('Random game')}</button><button type="button" class="r2-expand" data-open="bookmarks" title="${t('Open full page')}" aria-label="${t('Open full page')}">${icon('expand')}</button>`);
      }
      if (empty) setHtml(body, `<div class="r2-empty">${key === 'recommended' ? t('Nothing matches these filters. Relax one of them.') : favError && key === 'favorites' ? t('Could not load favorites. Reload the page.') : t('This list has no games yet.')}</div>`);
      else {
        delete body.dataset.h;
        setChildren(body, shown.map((i) => card(key, i, shape)));
      }
      if (key === 'recommended') {
        s.lastChild.hidden = list.length <= limit;
        updateGenres(s);
      }
      if (key === 'bookmarks') [...body.children].forEach((c) => (c.draggable = true));
      visible.push(s);
      need.push([shown.map((i) => i.uid), shape]);
    }
    setChildren(root, visible);
    if (source.recommended.length || source.continue.length) document.documentElement.classList.add('r2-ready');
    const filtering = filters.genre || filters.rating || filters.online || filters.days;
    fetchGames(need.flatMap(([u]) => u).concat(filtering ? source.recommended.map((i) => i.uid) : []));
    need.forEach(([u, shape]) => fetchImages(u, shape));
  }
  function updateGenres(s) {
    const sel = $('[data-f="genre"]', s);
    const list = [...new Set(source.recommended.map((i) => games.get(i.uid)?.genre_l1).concat(filters.genre).filter(Boolean))].sort();
    setHtml(sel, `<option value="">${t('Any genre')}</option>` + list.map((g) => `<option>${esc(g)}</option>`).join(''));
    sel.value = filters.genre;
  }
  let pending;
  function schedule() {
    pending ||= setTimeout(() => {
      pending = null;
      applyThemeClass();
      initHeader();
      renderDock();
      if (isHome()) { try { render(); } catch (e) { log('error', 'render', e); document.documentElement.classList.add('r2-ready'); } return; }
      decorateTiles();
      if (gamePid()) gamePage();
    }, 150);
  }

  async function loadFavorites(force) {
    const cache = read('favCache', null);
    if (cache?.me === me) favorites = cache.ids;
    try {
      if (force || cache?.me !== me || Date.now() - cache.at > 6e5) {
        const ids = [];
        let cursor = '';
        for (let page = 0; page < 4; page++) {
          const r = await api(`https://games.roblox.com/v2/users/${me}/favorite/games?limit=50&sortOrder=Desc&cursor=${encodeURIComponent(cursor)}`);
          ids.push(...r.data.map((g) => String(g.id)));
          cursor = r.nextPageCursor;
          if (!cursor) break;
        }
        favorites = ids;
        write('favCache', { me, ids, at: Date.now() });
      }
      favError = false;
    } catch (e) { log('warn', 'favorites', e); favError = !favorites.length; }
    schedule();
  }

  /* ═════════ Hover card ═════════ */
  let pop, popCard, openTimer, closeTimer;
  const shots = new Map(), descs = new Map();
  function closePop() { clearTimeout(openTimer); popCard?.classList.remove('r2-active'); pop?.closest('.r2-random')?.remove(); pop?.remove(); pop = popCard = null; }
  // scrolling a shelf moves the card away from the popup
  document.addEventListener('scroll', (e) => { if (pop && e.target !== document && !pop.contains(e.target)) closePop(); }, true);
  const scheduleClose = () => { clearTimeout(closeTimer); closeTimer = setTimeout(closePop, 180); };

  async function openPop(c, another) {
    if ($('.r2-ctx')) return;
    const { pid, native } = c.r2;
    let { uid } = c.r2;
    if (!uid) {
      try { uid = c.r2.uid = String((await api(`https://apis.roblox.com/universes/v1/places/${pid}/universe`)).universeId); }
      catch { return; }
    }
    await fetchGames([uid]);
    await fetchImages([uid], 'wide');
    if (!another && (!c.isConnected || !c.matches(':hover'))) return;
    closePop();
    const g = games.get(uid) || {};
    const full = g.name || c.r2.name || t('Game');
    const friendId = c.r2.friendId;
    const playing = friendsIn(uid);
    const dt = (label, iso) => iso ? `<dt>${label}</dt><dd><span title="${fullDate(iso)}" data-full="${fullDate(iso)}">${relDate(iso)}</span></dd>` : '';
    const dd = (label, v) => v ? `<dt>${label}</dt><dd>${esc(v)}</dd>` : '';
    const ddHtml = (label, html) => html ? `<dt>${label}</dt><dd>${html}</dd>` : '';
    const creator = g.creator && `<a href="${g.creator.type === 'Group' ? `/communities/${g.creator.id}` : `/users/${g.creator.id}/profile`}">${esc(g.creator.name)}</a>`;
    const genre = g.genre_l1 && `<a href="/discover/#/?Keyword=${encodeURIComponent(g.genre_l1)}">${esc(g.genre_l1)}</a>`;
    const here = playing.map((f) => `<a href="/users/${f.id}/profile">${esc(f.name)}</a>`).join(', ');
    const mine = [lastPlayed[uid] && `${t('You played')} ${relDate(new Date(lastPlayed[uid]).toISOString())}`, playtime[uid] && `${t('Playtime')} ${duration(playtime[uid])}`].filter(Boolean).join(' · ');
    pop = el('div', 'r2 r2-pop', `
      <div class="r2-media">
        <a class="r2-gallery" href="/games/${+pid}"><img alt="" src="${esc(images.get(`${uid}:wide`) || images.get(`${uid}:square`) || '')}"><div class="r2-dots"></div></a>
        <div class="r2-main">
          <h3 title="${esc(full)}"><a href="/games/${+pid}">${esc(cleanText(full))}</a></h3>
          <div class="r2-statrow"><div>${statLines(games.get(uid)).map((l) => `<div class="r2-meta">${l}</div>`).join('')}<div class="r2-meta">${esc(mine)}</div></div>
            <div class="r2-votes"><button type="button" data-a="up" title="${t('Like')}" aria-label="${t('Like')}">${icon('up')}</button><button type="button" data-a="down" title="${t('Dislike')}" aria-label="${t('Dislike')}">${icon('down')}</button></div></div>
          <div class="r2-actions">
            <button type="button" class="r2-primary" data-a="play">${icon('play')}${friendId ? t('Join friend') : t('Play')}</button>
            <button type="button" data-a="private" title="${t('Private server')}" aria-label="${t('Private server')}">${icon('lock')}</button>
            <button type="button" data-a="fav" disabled aria-label="${t('Favorites')}">${icon('star')}</button>
            <button type="button" data-a="mark" aria-label="${t('Bookmark')}">${icon('mark')}</button>
            <button type="button" data-a="hide" title="${t('Not interested')}" aria-label="${t('Not interested')}">${icon('hide')}</button>
          </div>
        </div>
      </div>
      <div class="r2-side"><div data-show="about">
        <div class="r2-tabs" role="tablist"><button type="button" role="tab" data-tabbtn="about" aria-selected="true">${t('About')}</button><button type="button" role="tab" data-tabbtn="lists" aria-selected="false">${t('Lists and note')}</button><button type="button" role="tab" data-tabbtn="badges" aria-selected="false" title="${t('Badges')}" aria-label="${t('Badges')}">${icon('trophy')}<span></span></button></div>
        <div class="r2-tab" data-tab="badges">${t('Loading…')}</div>
        <div class="r2-tab" data-tab="about">
          <dl>${ddHtml(t('Creator'), creator)}${ddHtml(t('Genre'), genre)}${dd(t('Server'), g.maxPlayers && t('up to {n} players', { n: g.maxPlayers }))}${dt(t('Created'), g.created)}${dt(t('Updated'), g.updated)}${ddHtml(t('Friends here'), here)}</dl>
          <div class="r2-desc" ${cfg.popupDesc ? '' : 'hidden'}></div>
        </div>
        <div class="r2-tab" data-tab="lists">
          <button type="button" data-a="addmark">${icon('mark')}${t('Add bookmark')}</button>
          <div class="r2-lists"></div>
          <textarea class="r2-note" placeholder="${t('Note about this game')}" aria-label="${t('Note about this game')}">${esc(notes[`g:${uid}`] || '')}</textarea>
        </div>
      </div></div>`);
    popCard = c;
    c.classList.add('r2-active');
    $('.r2-tabs', pop).onclick = (e) => { const tab = e.target.closest('[data-tabbtn]')?.dataset.tabbtn; if (!tab) return; showTab(pop, tab); if (tab === 'badges') showBadges(pop, uid); };

    // open to the right of the card, or to the left if it does not fit
    const r = c.getBoundingClientRect(), vw = document.documentElement.clientWidth;
    const w = Math.min(cfg.popupWidth, vw - 16);
    const narrow = w < 560;
    pop.classList.toggle('narrow', narrow);
    const panel = c.closest('.r2-panel')?.getBoundingClientRect(); // friend row: open next to the panel
    let left = panel ? (cfg.dockSide === 'right' ? panel.left - (narrow ? 360 : w) - 6 : panel.right + 6) : r.left + w <= vw - 8 ? r.left : r.right - w;
    left = Math.min(Math.max(8, left), vw - w - 8);
    pop.style.width = `${narrow ? Math.min(360, w) : w}px`;
    pop.style.left = `${left + scrollX}px`;
    document.body.append(pop);
    // the popup always overlaps its card, otherwise it flickers when the pointer travels to it
    if (another) {
      const veil = el('div', 'r2 r2-veil r2-random', `<div class="r2-randombox"><button type="button">${t('Another one')}</button></div>`);
      pop.classList.remove('narrow');
      pop.classList.toggle('narrow', innerWidth < 600);
      pop.style.cssText = `position:relative;width:${Math.min(narrow ? 360 : w, innerWidth - 32)}px`;
      veil.firstChild.prepend(pop);
      document.body.append(veil);
      veil.lastChild.lastChild.onclick = another;
      veil.onclick = (e) => { if (e.target === veil) closePop(); };
    } else {
    let top = r.top - 6;
    if (top + pop.offsetHeight > innerHeight - 8) top = Math.max(r.bottom + 6 - pop.offsetHeight, innerHeight - 8 - pop.offsetHeight);
    top = Math.max(($('#header')?.offsetHeight || 0) + 4, Math.min(top, r.top - 6));
    pop.style.top = `${top + scrollY}px`;

    pop.onmouseenter = () => clearTimeout(closeTimer);
    pop.onmouseleave = () => { if (!pop?.contains(document.activeElement)) scheduleClose(); };
    }
    $$('[data-full]', pop).forEach((s) => {
      const rel = s.textContent;
      s.onmouseenter = () => (s.textContent = s.dataset.full);
      s.onmouseleave = () => (s.textContent = rel);
    });
    gallery(pop, uid);
    description(pop, uid);
    const opened = pop;
    paintBadges(pop, uid); // cached count, no requests
    setTimeout(() => { if (pop === opened) checkVote(uid).then(() => pop === opened && paintVotes(opened, uid)); }, 400);
    actions(pop, uid, pid, full, native);
    $('.r2-note', pop).oninput = (e) => saveNote(`g:${uid}`, e.target.value);
    if (friendId) $('[data-a="play"]', pop).onclick = () => launch('followPlayerIntoGame', [friendId], `userId=${friendId}`);
  }

  function paintVotes(box, uid) {
    $('[data-a="up"]', box)?.setAttribute('aria-pressed', votes[uid]?.v === true);
    $('[data-a="down"]', box)?.setAttribute('aria-pressed', votes[uid]?.v === false);
  }
  function showTab(box, tab) {
    $('.r2-side > div', box).dataset.show = tab;
    $$('[data-tabbtn]', box).forEach((b) => b.setAttribute('aria-selected', b.dataset.tabbtn === tab));
  }
  const bump = (b) => { b.classList.remove('r2-bump'); void b.offsetWidth; b.classList.add('r2-bump'); };

  async function description(box, uid) {
    if (!cfg.popupDesc) return;
    const out = $('.r2-desc', box);
    if (!descs.has(uid)) {
      descs.set(uid, games.get(uid)?.description || '');
      if (!descs.get(uid)) {
        try { descs.set(uid, (await api(`https://games.roblox.com/v1/games?universeIds=${uid}`)).data[0]?.description || ''); }
        catch { descs.delete(uid); out.textContent = t('The description did not load.'); return; }
      }
    }
    out.textContent = descs.get(uid).split('\n')
      .map((l) => (l.trim() ? cleanDesc(l) : '')).join('\n').replace(/\n{3,}/g, '\n\n').trim() || t('No description.');
  }
  const cleanDesc = (l) => (cfg.cleanTitles === 'off' ? l : l
    .replace(/(?![©®™])\p{Extended_Pictographic}|[\uFE0F\u200D]/gu, '').replace(/([!?.~=\-_*|•─═━])\1{2,}/g, '$1').trim());

  async function gallery(box, uid) {
    if (!shots.has(uid)) {
      try {
        const r = await api(`https://thumbnails.roblox.com/v1/games/multiget/thumbnails?universeIds=${uid}&countPerUniverse=8&defaults=true&size=768x432&format=Png`);
        shots.set(uid, (r.data[0]?.thumbnails || []).map((t) => t.imageUrl).filter(Boolean));
      } catch { return; }
    }
    const list = shots.get(uid);
    if (!list.length) return;
    const a = $('.r2-gallery', box), img = $('img', a), dots = $('.r2-dots', a);
    img.src = list[0];
    if (list.length < 2) return;
    list.forEach((src) => { new Image().src = src; });
    dots.innerHTML = list.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
    a.onmousemove = (e) => {
      const r = a.getBoundingClientRect();
      const i = Math.min(list.length - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * list.length)));
      if (img.src !== list[i]) img.src = list[i];
      $$('i', dots).forEach((d, n) => d.classList.toggle('on', n === i));
    };
  }

  function actions(box, uid, pid, name, native) {
    const btn = (a) => $(`[data-a="${a}"]`, box);
    paintVotes(box, uid);
    for (const [name, value] of [['up', true], ['down', false]]) {
      btn(name).onclick = async (e) => {
        const b = e.currentTarget;
        b.disabled = true;
        await setVote(uid, value);
        b.disabled = false;
        paintVotes(box, uid);
        bump(b);
      };
    }
    const fav = btn('fav'), mark = btn('mark');
    const favUrl = `https://games.roblox.com/v1/games/${uid}/favorites`;
    let isFav = false;
    const paint = (b, on, yes, no) => { b.setAttribute('aria-pressed', on); b.title = on ? yes : no; $('svg', b).setAttribute('fill', on ? 'currentColor' : 'none'); };
    const paintFav = () => paint(fav, isFav, t('Remove from Favorites'), t('Add to Favorites'));
    api(favUrl).then((r) => { isFav = r.isFavorited; fav.disabled = false; paintFav(); }).catch(() => (fav.title = t('Favorites are unavailable')));
    fav.onclick = async () => {
      fav.disabled = true;
      try { await api(favUrl, { isFavorited: !isFav }); isFav = !isFav; paintFav(); bump(fav); toast(isFav ? t('Added to Favorites') : t('Removed from Favorites')); loadFavorites(true); }
      catch { toast(t('Roblox did not accept the favorite change. Try again later.')); }
      fav.disabled = false;
    };
    const drawLists = bindLists($('.r2-lists', box), uid);
    const addMark = btn('addmark');
    const paintMark = () => { paint(mark, !!bookmarks[uid], t('Remove bookmark'), t('Add bookmark')); addMark.hidden = !!bookmarks[uid]; drawLists(); };
    paintMark();
    mark.onclick = addMark.onclick = () => {
      toggleMark(uid, pid);
      paintMark();
      bump(mark);
      if (bookmarks[uid]) showTab(box, 'lists');
      toast(bookmarks[uid] ? t('Added to bookmarks') : t('Removed from bookmarks'));
    };
    btn('play').onclick = () => { markPlayed(uid); launch('joinMultiplayerGame', [+pid], `placeId=${+pid}`); };
    btn('hide').onclick = () => { closePop(); hideGame(uid, name); };
    btn('private').onclick = async (e) => {
      // use the Play Overlay script dialog if it already added a button to this game
      const rpo = native && $('.rpo-btn-private', native);
      if (rpo) { closePop(); rpo.click(); return; }
      const b = e.currentTarget;
      b.disabled = true;
      const price = await quickPrivate(uid, pid);
      b.disabled = false;
      if (price) b.textContent = `R$ ${price}`;
    };
  }

  const NATIVE = '.game-card-container, [data-testid="game-tile"], li.game-card, .game-card.game-tile';
  function hoverTarget(t) {
    const own = t.closest?.('.r2-card');
    if (own) return own;
    const row = cfg.friendPopup && t.closest?.('.r2-friend[data-uid]');
    if (row) {
      row.r2 = { uid: row.dataset.uid, pid: row.dataset.pid, name: '', friendId: +row.dataset.id };
      return row;
    }
    if (isHome() || !cfg.popupAll || t.closest?.('.r2')) return null;
    const c = t.closest?.(NATIVE);
    if (!c) return null;
    c.r2 = tileInfo(c);
    return c.r2 ? c : null;
  }
  document.addEventListener('mouseover', (e) => {
    const c = hoverTarget(e.target);
    if (!c) return;
    clearTimeout(closeTimer);
    if (!cfg.popup || c === popCard || c.contains(e.relatedTarget)) return;
    clearTimeout(openTimer);
    openTimer = setTimeout(() => openPop(c), cfg.popupDelay);
  });
  document.addEventListener('mouseout', (e) => {
    const c = hoverTarget(e.target);
    if (!c || c.contains(e.relatedTarget)) return;
    clearTimeout(openTimer);
    scheduleClose();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closePop(); $('.r2-veil')?.remove(); } });

  /* ═════════ Other pages ═════════ */
  function tileInfo(c) {
    const a = c.matches('a[href*="/games/"]') ? c : $('a[href*="/games/"]', c);
    if (!a) return null;
    const url = new URL(a.href, location.origin);
    const pid = url.pathname.match(/games\/(\d+)/)?.[1];
    if (!pid) return null;
    const uid = url.searchParams.get('universeId') || $('[data-universe-id]', c)?.dataset.universeId || (/^\d+$/.test(a.id) ? a.id : '');
    return { uid, pid, name: $('.game-card-name, [data-testid="game-tile-game-title"]', c)?.textContent.trim() || '', native: c };
  }
  function decorateTiles() {
    const need = [];
    for (const c of $$(NATIVE)) {
      if (c.closest('.r2')) continue;
      const info = tileInfo(c);
      if (!info?.uid) continue;
      c.classList.toggle('r2-dim', !!hidden[info.uid]);
      const g = games.get(info.uid);
      if (!g) need.push(info.uid);
      const native = $('.game-card-info', c);
      const inline = cfg.otherCards === 'home' && native;
      const overlay = cfg.otherCards === 'badge' || (cfg.otherCards === 'home' && !native);
      let line = $('.r2-nat-meta', c), badge = $('.r2-badges', c);
      native?.classList.toggle('r2-nat-hidden', !!(inline && g));
      if (!inline) line?.remove();
      if (!overlay) badge?.remove();
      // change only the text node value so React keeps its reference
      const name = $('.game-card-name', c);
      if (cfg.otherCards === 'home' && name?.childNodes.length === 1 && name.firstChild.nodeType === 3) {
        const clean = cleanText(name.title || name.textContent);
        if (clean && clean !== name.textContent) { name.title ||= name.textContent; name.firstChild.nodeValue = clean; }
      }
      if (!g) continue;
      if (inline) {
        if (!line) native.after((line = el('div', 'r2 r2-meta r2-nat-meta')));
        setHtml(line, statLines(g)[0] || statLines(g)[1]);
      } else if (overlay) {
        const thumb = $('.thumbnail-2d-container, .game-card-thumb-container', c);
        if (!thumb) continue;
        if (!badge) {
          if (getComputedStyle(thumb).position === 'static') thumb.style.position = 'relative';
          thumb.append((badge = el('span', 'r2 r2-badges')));
        }
        const text = `${num(g.playing)} · ${rating(g).pct ?? '—'}%`;
        if (badge.textContent !== text) badge.textContent = text;
      }
    }
    if (need.length) fetchGames(need);
  }

  // Never buys anything: paid servers are only reported, and expectedPrice: 0 makes Roblox reject a paid request
  async function quickPrivate(uid, pid) {
    const listUrl = `https://games.roblox.com/v1/games/${+pid}/private-servers?limit=25`;
    const join = (code) => { notePlayed(uid); launch('joinPrivateGame', [+pid, code], `placeId=${+pid}&accessCode=${encodeURIComponent(code)}`); };
    const serversTab = () => (location.href = `/games/${+pid}#!/game-instances`);
    try {
      const usable = (await api(listUrl)).data.filter((s) => s.accessCode);
      const server = usable.find((s) => String(s.owner?.id) === me) || usable[0];
      if (server) { toast(t('Joining a private server…')); return join(server.accessCode); }
      const raw = await api(`https://apis.roblox.com/private-servers-api/Universe-Private-Server-Settings?universeId=${uid}`).catch(() => null);
      const info = raw?.privateServerData ?? raw ?? {};
      const price = info.price ?? info.Price;
      if ((info.isAvailable ?? info.IsAvailable) === false || (info.privateServerLimit ?? info.PrivateServerLimit) === 0) return toast(t('Private servers are disabled in this game.'));
      if (price > 0) { toast(t('This private server costs {n} Robux. Nothing was bought.', { n: price }), t('Servers'), serversTab); return price; }
      const made = await api(`https://games.roblox.com/v1/games/vip-servers/${uid}`, { name: 'Private Server', expectedPrice: 0 }, { retries: 0 });
      const code = made.accessCode || (await api(listUrl)).data.find((s) => s.vipServerId === made.vipServerId)?.accessCode;
      if (!code) throw new Error('no access code');
      toast(t('Created a free private server, joining…'));
      join(code);
    } catch (e) {
      log('warn', 'private server', e);
      toast(t('Could not create a private server: {reason}', { reason: e.message }), t('Servers'), serversTab);
    }
  }
  function privateButton(uid, pid) {
    const play = $('#game-details-play-button-container');
    let btn = $('.r2-private');
    if (!cfg.gamePrivate || !play) return btn?.remove();
    if (btn) return;
    btn = el('button', 'r2 r2-private', `${icon('lock')}${t('Private server')}`);
    btn.type = 'button';
    btn.title = t('Join a private server or create a free one');
    btn.onclick = async () => { btn.disabled = true; await quickPrivate(uid, pid); btn.disabled = false; };
    play.after(btn);
  }

  let gameUid = '', gameFor = '';
  async function gamePage() {
    const pid = gamePid();
    let panel = $('.r2-gamepanel');
    if (gameFor !== pid) { gameFor = pid; gameUid = ''; panel?.remove(); panel = null; $('.r2-private')?.remove(); }
    if (!gameUid) {
      gameUid = $('#game-detail-meta-data')?.dataset.universeId || '';
      if (!gameUid) return;
    }
    const uid = gameUid;
    if (!panel) setTimeout(() => checkVote(uid, true), 1500);
    privateButton(uid, pid);
    if (!cfg.gamePanel) return panel?.remove();
    const tabs = $('.rbx-tabs-horizontal') || $('#horizontal-tabs');
    const host = $('#game-details-play-button-container')?.parentElement;
    if (!panel) {
      if (!tabs && !host) return;
      panel = el('div', 'r2 r2-gamepanel', `<div class="r2-stats"></div><div class="r2-actions">
        <button type="button" data-a="mark">${icon('mark')}<span></span></button><button type="button" data-a="hide">${icon('hide')}<span></span></button></div>
        <div class="r2-lists"></div><div class="r2-here"></div>
        <textarea class="r2-note" placeholder="${t('Note about this game')}" aria-label="${t('Note about this game')}">${esc(notes[`g:${uid}`] || '')}</textarea>`);
      tabs ? tabs.before(panel) : host.append(panel);
      const draw = bindLists($('.r2-lists', panel), uid);
      $('[data-a="mark"]', panel).onclick = () => { toggleMark(uid, pid); draw(); };
      $('[data-a="hide"]', panel).onclick = () => {
        if (hidden[uid]) delete hidden[uid];
        else hidden[uid] = cleanText(document.title.replace(/ - Roblox$/, ''));
        write('hidden', hidden);
        schedule();
      };
      $('.r2-note', panel).oninput = (e) => saveNote(`g:${uid}`, e.target.value);
      $('.r2-here', panel).onclick = (e) => {
        const id = +e.target.closest('button')?.dataset.fid;
        if (id) launch('followPlayerIntoGame', [id], `userId=${id}`);
      };
    }
    $('[data-a="mark"] span', panel).textContent = bookmarks[uid] ? t('Bookmarked') : t('Bookmark it');
    $('[data-a="hide"] span', panel).textContent = hidden[uid] ? t('Hidden from recommendations') : t('Not interested');
    setHtml($('.r2-here', panel), friendsIn(uid).map((f) => `<button type="button" data-fid="${f.id}">${esc(t('Join {name}', { name: f.name }))}</button>`).join(''));
    fetchGames([uid]);
    const g = games.get(uid);
    if (!g) return;
    const cell = (label, v) => `<div><small>${label}</small><b>${v}</b></div>`;
    setHtml($('.r2-stats', panel), cell(t('Playing now'), num(g.playing)) + cell(t('Liked'), `${rating(g).pct ?? '—'}%`) + cell(t('Ratings'), num(rating(g).total)) +
      cell(t('Visits'), num(g.visits)) + cell(t('In favorites'), num(g.favoritedCount)) + cell(t('Updated'), relDate(g.updated)) + cell(t('Your playtime'), duration(playtime[uid]) || '—'));
  }

  /* ═════════ Playtime, notes, search ═════════ */
  function duration(ms) {
    if (!ms) return '';
    const m = Math.round(ms / 60000);
    const unit = (v, u) => new Intl.NumberFormat(LOCALE, { style: 'unit', unit: u }).format(v);
    return m < 60 ? unit(m, 'minute') : `${unit(Math.floor(m / 60), 'hour')} ${unit(m % 60, 'minute')}`;
  }
  function saveNote(key, text) {
    if (text.trim()) notes[key] = text;
    else delete notes[key];
    write('notes', notes);
    schedule();
  }
  // your own presence tells which game you are in
  async function trackPlay() {
    if (!cfg.trackTime || !me || !isLeader()) return;
    try {
      const p = (await api('https://presence.roblox.com/v1/presence/users', { userIds: [+me] })).userPresences[0];
      const uid = p?.userPresenceType === 2 && p.universeId ? String(p.universeId) : null;
      const now = Date.now(), last = read('tick', {});
      playtime = read('playtime', {});
      if (uid && last.uid === uid && now - last.t < 180000) playtime[uid] = (playtime[uid] || 0) + now - last.t;
      if (uid) { lastPlayed[uid] = now; write('lastPlayed', lastPlayed); }
      write('playtime', playtime);
      write('tick', { uid, t: now });
    } catch (e) { log('warn', 'playtime', e); }
  }
  document.addEventListener('keydown', (e) => {
    if (!cfg.searchKey || !(e.ctrlKey || e.metaKey) || e.code !== 'KeyK') return;
    const input = $('#navbar-search-input') || $('#header input[type="search"]') || $('#header .navbar-search input');
    if (!input) return;
    e.preventDefault();
    e.stopPropagation();
    input.focus();
    input.click();
    input.select();
  }, true);

  /* ═════════ Friends and messages ═════════ */
  let dock, panelOpen = false, query = '', friendsError = false, timer;
  function initDock() {
    dock = el('div', 'r2 r2-dock', `
      <div class="r2-panel" data-p="pins" hidden><div class="r2-head">${t('Pinned friends')}</div><div class="r2-list" data-l="pins" style="max-height:28vh"></div></div>
      <div class="r2-panel" data-p="main" hidden>
        <div class="r2-head"><span>${t('Friends')}</span><button type="button" data-a="cfg" title="${t('Settings')}" aria-label="${t('Settings')}">${icon('gear')}</button></div>
        <input type="search" placeholder="${t('Find a friend')}" aria-label="${t('Find a friend')}">
        <div class="r2-list" data-l="all">${t('Loading…')}</div>
      </div>
      <a data-a="msg" href="/my/messages/#!/inbox"><button type="button" class="r2-fab" tabindex="-1">${t('Messages')}<span class="r2-badge" data-b="msg" hidden></span></button></a>
      <button type="button" class="r2-fab" data-a="friends">${t('Friends')}<span class="r2-badge" data-b="fr" hidden></span></button>`);
    document.body.append(dock);
    $('input', dock).oninput = (e) => { query = e.target.value.toLowerCase(); renderDock(); };
    dock.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.a === 'friends') { panelOpen = !panelOpen; renderDock(); if (panelOpen) poll(); }
      if (b.dataset.a === 'cfg') openSettings();
    });
  }
  function friendRow(f, places) {
    const game = f.type === 2;
    const same = game && f.uid ? places.get(f.uid) : 0;
    const status = game ? `${cleanText(f.location) || t('In game')}${same > 1 ? `, ${t('friends here: {n}', { n: same })}` : ''}`
      : f.type === 3 ? t('In Studio') : f.type ? t('Online') : t('Offline');
    const note = notes[`u:${f.id}`];
    const playing = game && f.uid && f.pid;
    return `<div class="r2-friend ${game ? 'game' : f.type ? '' : 'off'}" data-id="${f.id}" ${playing ? `data-uid="${f.uid}" data-pid="${f.pid}"` : ''}>
      <img alt="" src="${esc(f.avatar)}"><div class="r2-who"><a href="/users/${f.id}/profile" title="${esc(note || t('Right-click for actions'))}"><span>${esc(f.name)}${pins.includes(f.id) ? icon('pin') : ''}</span><small>${esc(note ? `${status} · ${note}` : status)}</small></a></div>
      ${playing && cfg.friendIcons && images.get(`${f.uid}:square`) ? `<img class="r2-game" alt="" src="${esc(images.get(`${f.uid}:square`))}">` : ''}</div>`;
  }
  function togglePin(fid) {
    pins = pins.includes(fid) ? pins.filter((x) => x !== fid) : [...pins, fid];
    write('pins', pins);
    renderDock();
  }
  function editNote(row, fid) {
    const input = el('input');
    input.type = 'text';
    input.dataset.usernote = 1;
    input.placeholder = t('Note, press Enter to save');
    input.value = notes[`u:${fid}`] || '';
    row.querySelector('a').replaceWith(input);
    input.style.cssText = 'flex:1;min-width:0';
    input.focus();
    input.onkeydown = (ev) => { if (ev.key === 'Enter') input.blur(); };
    input.onblur = () => { saveNote(`u:${fid}`, input.value); delete row.parentElement.dataset.h; renderDock(); };
  }

  /* ═════════ Right-click menu ═════════ */
  function closeMenu() { $('.r2-ctx')?.remove(); }
  function openMenu(x, y, items) {
    closePop();
    closeMenu();
    const box = el('div', 'r2 r2-ctx');
    items.filter(Boolean).forEach(([label, action, checked]) => {
      const b = el('button', checked ? 'on' : '', esc(label));
      b.type = 'button';
      b.onclick = () => { closeMenu(); action(); };
      box.append(b);
    });
    document.body.append(box);
    box.style.left = `${Math.max(8, Math.min(x, innerWidth - box.offsetWidth - 8))}px`;
    box.style.top = `${Math.max(8, Math.min(y, innerHeight - box.offsetHeight - 8))}px`;
    box.firstChild?.focus({ preventScroll: true });
  }
  const copyLink = (path) => navigator.clipboard.writeText(location.origin + path).then(() => toast(t('Link copied')));
  function friendMenu(row) {
    const fid = +row.dataset.id;
    const f = friends.find((x) => x.id === fid);
    const profile = `/users/${fid}/profile`;
    return [
      f?.type === 2 && f.uid && [t('Join game'), () => launch('followPlayerIntoGame', [fid], `userId=${fid}`)],
      [t('Open profile'), () => (location.href = profile)],
      [t('Edit note'), () => editNote(row, fid)],
      [pins.includes(fid) ? t('Unpin') : t('Pin'), () => togglePin(fid)],
      [t('Copy link'), () => copyLink(profile)],
    ];
  }
  function hideGame(uid, name) {
    hidden[uid] = cleanText(name);
    write('hidden', hidden);
    schedule();
    toast(t('Game hidden. You can restore it in settings.'), t('Undo'), () => { delete hidden[uid]; write('hidden', hidden); schedule(); });
  }
  function gameMenu({ uid, pid, name }) {
    const path = `/games/${+pid}`;
    const full = games.get(uid)?.name || name || t('Game');
    const toggleList = (list) => {
      const l = bookmarks[uid].lists;
      bookmarks[uid].lists = l.includes(list) ? l.filter((x) => x !== list) : [...l, list];
      write('bookmarks', bookmarks);
      schedule();
      toast(bookmarks[uid].lists.includes(list) ? t('Added to “{name}”', { name: list }) : t('Removed from “{name}”', { name: list }));
    };
    return [
      [t('Play'), () => { markPlayed(uid); launch('joinMultiplayerGame', [+pid], `placeId=${+pid}`); }],
      [t('Private server'), () => quickPrivate(uid, pid)],
      [bookmarks[uid] ? t('Remove bookmark') : t('Add bookmark'), () => { toggleMark(uid, pid); toast(bookmarks[uid] ? t('Added to bookmarks') : t('Removed from bookmarks')); }],
      ...(bookmarks[uid] ? tagList().map((list) => [list, () => toggleList(list), bookmarks[uid].lists.includes(list)]) : []),
      [t('Like'), () => setVote(uid, true), votes[uid]?.v === true],
      [t('Dislike'), () => setVote(uid, false), votes[uid]?.v === false],
      [t('Not interested'), () => hideGame(uid, full)],
      [t('Open in new tab'), () => window.open(path, '_blank', 'noopener')],
      [t('Copy link'), () => copyLink(path)],
    ];
  }
  // Shift + right-click keeps the browser menu
  document.addEventListener('contextmenu', (e) => {
    if (!cfg.contextMenu || e.shiftKey) return;
    const head = e.target.closest?.('.r2-head')?.querySelector('[data-open]')?.dataset.open;
    if (head && !e.target.closest('input, select')) {
      e.preventDefault();
      return openMenu(e.clientX, e.clientY, sectionMenu(head));
    }
    const row = e.target.closest?.('.r2-friend[data-id]');
    const card = !row && (e.target.closest?.('.r2-card') || e.target.closest?.(NATIVE));
    const info = card && (card.classList.contains('r2-card') ? card.r2 : tileInfo(card));
    if (!row && !info?.uid) return;
    e.preventDefault();
    const box = (row || card).getBoundingClientRect(); // the menu key reports no pointer position
    openMenu(e.clientX || box.left + 20, e.clientY || box.top + 20, row ? friendMenu(row) : gameMenu(info));
  });
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest?.('.r2-ctx')) closeMenu(); }, true);
  document.addEventListener('scroll', (e) => { if (!e.target.closest?.('.r2-ctx')) closeMenu(); }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', (e) => {
    const face = e.target.closest?.('[data-profile]');
    if (!face) return;
    e.preventDefault();
    location.href = `/users/${+face.dataset.profile}/profile`;
  }, true);

  function renderDock() {
    dock.hidden = !cfg.dock || !(isHome() || cfg.dockAll);
    if (dock.contains(document.activeElement) && document.activeElement.matches('[data-usernote]')) return;
    if (cfg.friendIcons || cfg.friendPopup) fetchImages(friends.filter((f) => f.type === 2 && f.uid).map((f) => String(f.uid)), 'square');
    $('[data-a="msg"]', dock).hidden = !cfg.messagesBtn;
    const rank = (f) => (f.type === 2 ? 0 : f.type ? 1 : 2);
    const sorted = [...friends].sort((a, b) => rank(a) - rank(b));
    const places = new Map();
    friends.forEach((f) => f.type === 2 && f.uid && places.set(f.uid, (places.get(f.uid) || 0) + 1));
    const pinned = sorted.filter((f) => pins.includes(f.id) && (cfg.showOfflinePins || f.type));
    const list = sorted.filter((f) => f.name.toLowerCase().includes(query) && (cfg.showOffline || f.type || query));
    $('[data-p="main"]', dock).hidden = !panelOpen;
    $('[data-p="pins"]', dock).hidden = !pinned.length || !(panelOpen || cfg.keepPins);
    setHtml($('[data-l="pins"]', dock), pinned.map((f) => friendRow(f, places)).join(''));
    const all = $('[data-l="all"]', dock);
    all.style.maxHeight = pinned.length ? '34vh' : '56vh';
    setHtml(all, friendsError ? t('Roblox did not return the friend list. Retrying in 20 seconds.') : list.map((f) => friendRow(f, places)).join('') || t('No one found'));
    const online = friends.filter((f) => f.type).length;
    const badge = (k, text) => { const b = $(`[data-b="${k}"]`, dock); b.textContent = text; b.hidden = !text; };
    badge('fr', requests ? `${online} +${requests}` : online || '');
    badge('msg', unread || '');
  }
  async function loadFriends() {
    const cache = read('friendCache', null);
    if (!friends.length && cache?.me === me) { friends = cache.list.map((f) => ({ ...f, type: 0 })); renderDock(); }
    if (cache?.me === me && Date.now() - cache.at < 6e5) return poll();
    try {
      const ids = (await api(`https://friends.roblox.com/v1/users/${me}/friends?userSort=StatusFrequents`)).data.map((f) => f.id);
      const names = new Map(), avatars = new Map();
      for (const part of chunk(ids, 100)) {
        const [u, a] = await Promise.all([
          api('https://users.roblox.com/v1/users', { userIds: part, excludeBannedUsers: false }),
          api(`https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${part.join(',')}&size=48x48&format=Png`),
        ]);
        u.data.forEach((x) => names.set(x.id, x.displayName || x.name));
        a.data.forEach((x) => avatars.set(x.targetId, x.imageUrl));
      }
      friends = ids.map((id) => ({ id, name: names.get(id) || String(id), avatar: avatars.get(id), type: 0 }));
      write('friendCache', { me, at: Date.now(), list: friends.map(({ id, name, avatar }) => ({ id, name, avatar })) });
      friendsError = false;
      await poll();
    } catch (e) {
      log('warn', 'friends', e);
      friendsError = !friends.length;
      renderDock();
      setTimeout(loadFriends, 20000);
      if (friends.length) poll();
    }
  }
  function applyPresence(entries) {
    const map = new Map(entries || []);
    friends.forEach((f) => {
      const p = map.get(f.id);
      if (!p) return;
      if (cfg.notify && f.seen && pins.includes(f.id) && !document.hidden) {
        if (p.type === 2 && (f.type !== 2 || f.uid !== p.uid)) toast(t('{name} is playing: {game}', { name: f.name, game: cleanText(p.location) || t('a game') }));
        else if (p.type === 1 && !f.type) toast(t('{name} is online', { name: f.name }));
      }
      Object.assign(f, p, { seen: true });
    });
    renderDock();
    schedule();
  }
  async function refreshPresence() {
    try {
      const entries = [];
      for (const part of chunk(friends.map((f) => f.id), 50)) {
        (await api('https://presence.roblox.com/v1/presence/users', { userIds: part })).userPresences.forEach((p) =>
          entries.push([p.userId, { type: p.userPresenceType, uid: p.universeId, pid: p.rootPlaceId || p.placeId, location: p.lastLocation }]));
      }
      write('live', { ...read('live', {}), me, at: Date.now(), presence: entries });
      applyPresence(entries);
    } catch (e) { log('warn', 'presence', e); }
  }
  async function refreshBadges() {
    try { unread = (await api('https://privatemessages.roblox.com/v1/messages/unread/count')).count; } catch { /* logged by api() */ }
    try { requests = (await api('https://friends.roblox.com/v1/my/friends/requests/count')).count; } catch { /* logged by api() */ }
    write('live', { ...read('live', {}), me, unread, requests });
    renderDock();
  }
  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => { if (!document.hidden || leading) poll(); }, Math.max(15, cfg.refreshSec) * 1000);
  }

  /* ═════════ Settings dialog ═════════ */
  const C = (k, label) => [k, label, 'check'];
  const N = (k, label, min, max) => [k, label, 'number', min, max];
  const S = (k, label, opts) => [k, label, 'select', opts];
  const SHAPES = [['square', t('Square')], ['wide', '16:9']];
  const SCHEMA = {
    [t('Language (reloads the page)')]: [S('lang', t('Language (reloads the page)'), [['auto', t('Auto (browser)')], ['en', 'English'], ['ru', 'Русский'], ['zh', '中文'], ['es', 'Español'], ['pt', 'Português']])],
    [t('Theme')]: [S('theme', t('Theme'), [['auto', t('Same as Roblox')], ['dark', t('Dark')], ['black', t('Black (OLED)')], ['nord', 'Nord'], ['violet', t('Violet')], ['light', t('Light')], ['steam', 'Steam'], ['discord', 'Discord'], ['vk', 'VK'], ['dracula', 'Dracula'], ['mocha', 'Catppuccin Mocha'], ['tokyo', 'Tokyo Night'], ['gruvbox', 'Gruvbox'], ['forest', t('Forest')], ['rose', t('Rose')], ['custom', t('Custom')]]),
      C('ownAccent', t('Override the theme accent with mine')), ['accent', t('Accent'), 'color'], S('cardStyle', t('Card style'), [['flat', t('Flat')], ['panel', t('Panel')], ['outline', t('Outline')], ['lift', t('Lift on hover')]]), C('hideUntilReady', t('Hide the stock home page until the new one is ready')), ['cBg', t('Custom theme: background'), 'color'], ['cSoft', t('Custom theme: surfaces'), 'color'], ['cText', t('Custom theme: text'), 'color'], ['cMute', t('Custom theme: secondary text'), 'color'],
      N('fontSize', t('Text size, px'), 12, 18), C('systemFont', t('System font')), C('animations', t('Animations')), C('styleRpo', t('Style Play Overlay buttons to match'))],
    [t('Other pages')]: [C('sidebarAll', t('Hide the sidebar everywhere')), C('dockAll', t('Friends widget everywhere')), C('popupAll', t('Hover cards everywhere')), C('gamePanel', t('Panel on the game page')), C('gamePrivate', t('Private server button next to Play')), S('otherCards', t('Roblox cards on other pages'), [['home', t('Same as home')], ['badge', t('Badge on thumbnail')], ['off', t('Leave as is')]])],
    [t('Convenience')]: [C('searchKey', t('Ctrl+K focuses Roblox search')), C('friendPopup', t('Game card when hovering a friend')), C('friendIcons', t('Game icon in the friend list')),
      C('trackTime', t('Track playtime')), N('updatedDays', t('“Updated” badge, days'), 0, 30), N('cacheMin', t('Game cache, minutes'), 5, 1440), C('notify', t('Notify when a pinned friend comes online or switches games'))],
    [t('Header')]: [C('centerSearch', t('Centered search, sections on the left')), C('showUsername', t('@username under display name')), C('robuxByProfile', t('Robux right after profile')), C('logoMenu', t('Menu on logo hover')),
      C('hideCharts', t('Hide Charts')), C('hideMarket', t('Hide Marketplace')), C('hideCreate', t('Hide Create')), C('hideRobuxLink', t('Hide the Robux link')), C('hideBell', t('Hide notifications')), C('hideRobux', t('Hide balance'))],
    [t('Page')]: [C('hideSidebar', t('Hide the sidebar')), C('hideChat', t('Hide Roblox chat')), C('hideAccountBanner', t('Hide the “Set up your account” banner')), C('hideFooter', t('Hide the footer')), N('maxWidth', t('Home width, px (0 = full)'), 0, 4000), ['customCss', t('Custom CSS'), 'area']],
    [t('Cards')]: [S('shelfShape', t('Shape on shelves'), SHAPES), N('shelfSize', t('Size on shelves, px'), 100, 320), S('gridShape', t('Shape in Recommended'), SHAPES), N('gridSize', t('Minimum width in Recommended, px'), 140, 480), N('gap', t('Gap between games, px'), 4, 40), N('radius', t('Corner radius, px'), 0, 24),
      S('cleanTitles', t('Clean up titles'), [['tags', t('Remove emoji and [tags]')], ['emoji', t('Emoji only')], ['off', t('Leave as is')]]), S('titleLines', t('Title lines'), [[1, '1'], [2, '2']]),
      C('statPlaying', t('Show player count')), C('statRating', t('Show rating')), C('statVotes', t('Show number of ratings')), C('statVisits', t('Show visits')), C('friendsOnCards', t('Friend avatars on games')), C('wheelScroll', t('Scroll shelves with the mouse wheel'))],
    [t('Hover card')]: [C('popup', t('Open on hover')), N('popupDelay', t('Delay, ms'), 0, 1500), N('popupWidth', t('Width, px'), 360, 900), C('popupDesc', t('Show description')), N('fullDateAfter', t('Exact date when older than, days'), 0, 10000)],
    [t('Friends')]: [C('contextMenu', t('Own right-click menu on games and friends')), C('dock', t('Friends widget (settings are also in the Violentmonkey menu)')), S('dockSide', t('Corner'), [['right', t('Right')], ['left', t('Left')]]), C('messagesBtn', t('Messages button')), C('showOffline', t('Show offline friends')), C('keepPins', t('Keep pinned friends on screen')), C('showOfflinePins', t('Pinned friends when offline')), N('refreshSec', t('Refresh statuses, seconds'), 15, 600)],
    [t('Marks on cards')]: [S('marksPos', t('Position of marks'), [['below', t('Under the picture')], ['over', t('On the picture')]]), C('markPlayedOn', t('Played')), C('markFavOn', t('Favorite')),
      C('markLikedOn', t('Liked')), C('markDislikedOn', t('Disliked')), C('checkVotes', t('Check likes and dislikes'))],
  };
  function apply() {
    write('cfg', cfg);
    applyStyle();
    closePop();
    startTimer();
    if (dock) delete $('[data-l="all"]', dock).dataset.h;
    renderDock();
    schedule();
  }
  function openSettings() {
    $('.r2-veil')?.remove();
    const veil = el('div', 'r2 r2-veil', `<div class="r2-dialog" role="dialog" aria-label="${t('Settings')}">
      <header><h3>${t('Settings')}</h3><button type="button" data-a="close">${t('Close')}</button></header><nav></nav>
      <section></section><footer><button type="button" data-a="reset">${t('Reset to defaults')}</button></footer></div>`);
    document.body.append(veil);
    const body = $('section', veil);
    const input = ([k, t, type, a, b]) => {
      const control = type === 'select' ? `<select data-k="${k}">${a.map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select>`
        : type === 'area' ? `<textarea data-k="${k}" spellcheck="false"></textarea>`
          : `<input data-k="${k}" type="${type === 'check' ? 'checkbox' : type}" ${type === 'number' ? `min="${a}" max="${b}"` : ''}>`;
      return `<label class="r2-row" ${type === 'area' ? 'style="display:block"' : ''}><span>${t}</span>${control}</label>`;
    };
    const TABS = [['general', t('General'), ['Language (reloads the page)', 'Page', 'Other pages', 'Convenience']], ['look', t('Appearance'), ['Theme']], ['head', t('Header'), ['Header']],
      ['cards', t('Cards'), ['Cards', 'Marks on cards', 'Hover card']], ['friends', t('Friends'), ['Friends']], ['lists', t('Lists'), []], ['data', t('Data'), []], ['log', t('Log'), []]];
    let tab = 'general';
    const h = (text) => `<h3 style="margin:14px 0 4px">${text}</h3>`;
    const groups = (names) => names.map((n) => (SCHEMA[t(n)] ? h(t(n)) + SCHEMA[t(n)].map(input).join('') : '')).join('');
    const pages = {
      general: () => h(t('Sections and order')) + cfg.order.map((k, i) => `<div class="r2-row"><label><input type="checkbox" data-sec="${k}" ${cfg.off.includes(k) ? '' : 'checked'}> ${SECTION_NAMES[k]}</label><span>
          <button type="button" data-move="${i}" data-d="-1" ${i ? '' : 'disabled'} aria-label="${t('Move up')}">▲</button> <button type="button" data-move="${i}" data-d="1" ${i < cfg.order.length - 1 ? '' : 'disabled'} aria-label="${t('Move down')}">▼</button></span></div>`).join(''),
      look: () => h(t('Individual buttons')) + Object.entries(BUTTONS).map(([k, [label]]) => {
        const b = btnCfg(k);
        return `<div style="padding:6px 0"><div>${label}</div><div class="r2-lists">
          <select data-btn="${k}.look" aria-label="${label}: ${t('style')}">${[['roblox', t('Same as Roblox')], ['accent', t('Accent')], ['outline', t('Outline style')], ['white', t('Contrast')], ['custom', t('Own colors')]].map(([v, n]) => `<option value="${v}" ${b.look === v ? 'selected' : ''}>${n}</option>`).join('')}</select>
          <input type="color" data-btn="${k}.bg" value="${b.bg}" title="${t('Background (for own colors)')}"><input type="color" data-btn="${k}.color" value="${b.color}" title="${t('Text (for own colors)')}">
          <label>${t('radius')} <input type="number" data-btn="${k}.radius" value="${b.radius}" min="0" max="30" style="width:64px"></label>
          <label>${t('height')} <input type="number" data-btn="${k}.height" value="${b.height}" min="24" max="60" style="width:64px"></label></div></div>`;
      }).join(''),
      head: () => h(t('Logo menu items')) + navItems().map(([name]) => `<label class="r2-row"><span>${esc(name)}</span><input type="checkbox" data-menu="${esc(name)}" ${cfg.menuHidden.includes(name) ? '' : 'checked'}></label>`).join(''),
      lists: () => h(t('Your lists')) + tagList().map((name, i) => `<div class="r2-row"><input type="text" data-rename="${i}" value="${esc(name)}" aria-label="${t('Rename')}" style="flex:1">
          <small>${t('games: {n}', { n: Object.values(bookmarks).filter((b) => b.lists.includes(name)).length })}</small>
          <span><button type="button" data-list-move="${i}" data-d="-1" ${i ? '' : 'disabled'} aria-label="${t('Move up')}">▲</button> <button type="button" data-list-move="${i}" data-d="1" ${i < tagList().length - 1 ? '' : 'disabled'} aria-label="${t('Move down')}">▼</button> <button type="button" data-list-del="${i}">${t('Delete')}</button></span></div>`).join('') +
        `<div class="r2-row"><input type="text" data-list-new placeholder="${t('New list')}" style="flex:1"><button type="button" data-a="add-list">${t('Add')}</button></div>` +
        h(t('Hidden games')) + (Object.entries(hidden).map(([u, n]) => `<div class="r2-row"><span>${esc(n)}</span><button type="button" data-unhide="${u}">${t('Restore')}</button></div>`).join('') || `<div class="r2-empty">${t('Nothing is hidden yet.')}</div>`),
      data: () => h(t('Export and import')) + `<textarea data-json aria-label="${t('Settings as JSON')}" placeholder="${t('Press Export, or paste previously saved text here')}"></textarea>
        <div style="margin-top:6px"><button type="button" data-a="export">${t('Export')}</button> <button type="button" data-a="import">${t('Import')}</button></div>` +
        h(t('Playtime')) + (Object.entries(playtime).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([u, ms]) => `<div class="r2-row"><span>${esc(cleanText(games.get(u)?.name) || `${t('Game')} ${u}`)}</span><span>${duration(ms)}</span></div>`).join('') || `<div class="r2-empty">${t('Counted while at least one Roblox tab is open.')}</div>`),
      log: () => `<p>${t('User ids, names and access codes are masked.')}</p><textarea data-log readonly style="height:300px">${esc(logs.map(redact).join('\n'))}</textarea>
        <div style="margin-top:6px"><button type="button" data-a="copy-log">${t('Copy')}</button> <button type="button" data-a="clear-log">${t('Clear')}</button></div>`,
    };
    const draw = () => {
      const names = TABS.find(([id]) => id === tab)[2];
      $('nav', veil).innerHTML = TABS.map(([id, name]) => `<button type="button" data-page="${id}" aria-pressed="${id === tab}">${name}</button>`).join('');
      // general and appearance put their switches around the custom blocks
      body.innerHTML = tab === 'general' ? groups(names.slice(0, 1)) + pages.general() + groups(names.slice(1)) : groups(names) + (pages[tab]?.() || '');
      $$('[data-k]', body).forEach((i) => { if (i.type === 'checkbox') i.checked = cfg[i.dataset.k]; else i.value = cfg[i.dataset.k]; });
    };
    const saveLists = (lists) => { cfg.lists = lists; apply(); draw(); };
    const renameList = (i, name) => {
      const lists = [...tagList()], old = lists[i];
      name = name.trim();
      if (!name || lists.includes(name)) return draw();
      lists[i] = name;
      Object.values(bookmarks).forEach((b) => (b.lists = b.lists.map((x) => (x === old ? name : x))));
      write('bookmarks', bookmarks);
      saveLists(lists);
    };
    draw();
    body.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('[data-list-new]')) $('[data-a="add-list"]', body).click(); });
    body.addEventListener('change', (e) => {
      const i = e.target, k = i.dataset.k;
      if (i.dataset.rename) return renameList(+i.dataset.rename, i.value);
      if (i.dataset.btn) {
        const [key, prop] = i.dataset.btn.split('.');
        cfg.btn[key] = { ...cfg.btn[key], [prop]: i.type === 'number' ? +i.value : i.value };
        return apply();
      }
      if (k === 'lang') { cfg.lang = i.value; write('cfg', cfg); return location.reload(); }
      const toggle = (list, v) => (i.checked ? list.filter((x) => x !== v) : [...list, v]);
      if (k) {
        cfg[k] = i.type === 'checkbox' ? i.checked : typeof DEFAULTS[k] === 'number' ? Math.min(+i.max || Infinity, Math.max(+i.min || 0, +i.value)) : i.value;
        if (k === 'accent' && !/^#[0-9a-f]{6}$/i.test(cfg.accent)) cfg.accent = DEFAULTS.accent;
      } else if (i.dataset.sec) cfg.off = toggle(cfg.off, i.dataset.sec);
      else if (i.dataset.menu) cfg.menuHidden = toggle(cfg.menuHidden, i.dataset.menu);
      else return;
      apply();
    });
    veil.addEventListener('click', (e) => {
      if (e.target === veil) return veil.remove();
      const b = e.target.closest('button');
      if (!b) return;
      const { a, move, d, unhide, page, listMove, listDel } = b.dataset;
      if (page) { tab = page; return draw(); }
      if (listDel) {
        const lists = [...tagList()], [gone] = lists.splice(+listDel, 1);
        Object.values(bookmarks).forEach((m) => (m.lists = m.lists.filter((x) => x !== gone)));
        write('bookmarks', bookmarks);
        return saveLists(lists);
      }
      if (listMove) {
        const lists = [...tagList()], i = +listMove, j = i + +d;
        [lists[i], lists[j]] = [lists[j], lists[i]];
        return saveLists(lists);
      }
      if (a === 'add-list') {
        const name = $('[data-list-new]', body).value.trim();
        return name ? saveLists([...new Set([...tagList(), name])]) : undefined;
      }
      if (a === 'copy-log') { const box = $('[data-log]', body); navigator.clipboard.writeText(box.value).then(() => toast(t('Copied'))).catch(() => box.select()); }
      if (a === 'clear-log') { logs.length = 0; write('logs', logs); draw(); }
      if (a === 'close') return veil.remove();
      if (a === 'reset') { Object.assign(cfg, structuredClone(DEFAULTS)); apply(); draw(); }
      if (move) {
        const i = +move, j = i + +d;
        [cfg.order[i], cfg.order[j]] = [cfg.order[j], cfg.order[i]];
        apply(); draw();
      }
      if (unhide) { delete hidden[unhide]; write('hidden', hidden); schedule(); draw(); }
      if (a === 'export') { const t = $('[data-json]', body); t.value = JSON.stringify({ cfg, bookmarks, hidden, pins, lastPlayed, notes, playtime }); t.select(); }
      if (a === 'import') {
        try {
          const data = JSON.parse($('[data-json]', body).value);
          Object.assign(cfg, data.cfg);
          bookmarks = data.bookmarks || bookmarks; hidden = data.hidden || hidden;
          pins = data.pins || pins; lastPlayed = data.lastPlayed || lastPlayed;
          notes = data.notes || notes; playtime = data.playtime || playtime;
          Object.entries({ bookmarks, hidden, pins, lastPlayed, notes, playtime }).forEach(([k, v]) => write(k, v));
          apply(); draw(); toast(t('Settings imported.'));
        } catch { toast(t('This does not look like exported settings. Paste the whole text.')); }
      }
    });
  }

  /* ═════════ Tabs: one tab polls Roblox, the others read its results ═════════ */
  const TAB = Math.random().toString(36).slice(2);
  let leading = false;
  function isLeader() {
    const lead = read('leader', null);
    const free = !lead || lead.id === TAB || Date.now() - lead.t > 70000 || (lead.hidden && !document.hidden);
    if (free) write('leader', { id: TAB, t: Date.now(), hidden: document.hidden });
    if (free !== leading) { leading = free; log('info', free ? 'this tab now polls Roblox' : 'another tab polls Roblox'); }
    return free;
  }
  addEventListener('pagehide', () => { if (leading) write('leader', null); });

  function syncTabs() {
    if (typeof GM_addValueChangeListener !== 'function') return;
    const on = (key, apply) => GM_addValueChangeListener(key, (_, __, value, remote) => { if (remote && value) { apply(value); schedule(); } });
    on('bookmarks', (v) => (bookmarks = v));
    on('hidden', (v) => (hidden = v));
    on('pins', (v) => (pins = v));
    on('notes', (v) => (notes = v));
    on('lastPlayed', (v) => (lastPlayed = v));
    on('playtime', (v) => (playtime = v));
    on('played', (v) => Object.assign(played, v));
    on('votes', (v) => Object.assign(votes, v));
    on('favCache', (v) => { if (v.me === me) favorites = v.ids; });
    on('cfg', (v) => { Object.assign(cfg, v); applyStyle(); });
    on('gameCache', (v) => Object.entries(v).forEach(([k, g]) => { if (!games.get(k) || games.get(k).at < g.at) games.set(k, g); }));
    on('live', applyLive);
  }
  function applyLive(live) {
    if (!live || live.me !== me) return;
    unread = live.unread ?? unread;
    requests = live.requests ?? requests;
    applyPresence(live.presence);
  }
  async function poll() {
    if (!me) return;
    if (!isLeader()) return applyLive(read('live', null));
    const live = read('live', null);
    if (live?.me === me && Date.now() - live.at < cfg.refreshSec * 800) return applyLive(live);
    await refreshPresence();
    await refreshBadges();
  }

  /* ═════════ Marks: played, favorite, liked, disliked ═════════ */
  let playedTimer;
  function notePlayed(uid) {
    if (!uid || played[uid]) return;
    played[uid] = 1;
    playedTimer ||= setTimeout(() => { playedTimer = null; write('played', { ...read('played', {}), ...played }); }, 1000);
  }
  const isPlayed = (uid) => !!(played[uid] || lastPlayed[uid] || playtime[uid]);
  function marksOf(uid) {
    return {
      played: isPlayed(uid), fav: favorites.includes(uid), liked: votes[uid]?.v === true, disliked: votes[uid]?.v === false,
    };
  }
  const voteWanted = new Set();
  const seenCards = new IntersectionObserver((entries) => entries.forEach((e) => {
    const uid = e.target.r2?.uid;
    if (uid && e.isIntersecting) voteWanted.add(uid);
    else voteWanted.delete(uid);
  }));
  async function checkVote(uid, force) {
    if (!me || (!force && Date.now() - (votes[uid]?.at || 0) < 864e5)) return;
    votes[uid] = { ...votes[uid], at: Date.now() };
    try {
      const r = await api(`https://games.roblox.com/v1/games/${uid}/votes/user`, undefined, { retries: 1 });
      votes[uid] = { v: r.userVote ?? null, at: Date.now() };
      // Roblox only lets people vote after they have played
      if (r.canVote || r.userVote != null) notePlayed(uid);
      write('votes', Object.fromEntries(Object.entries({ ...read('votes', {}), ...votes }).slice(-1500)));
      schedule();
    } catch { /* logged by api() */ }
  }
  let voteBusy = false;
  async function voteTick() {
    if (voteBusy || document.hidden || !cfg.checkVotes) return;
    const uid = [...voteWanted].find((u) => Date.now() - (votes[u]?.at || 0) > 864e5);
    if (!uid) return;
    voteBusy = true;
    await checkVote(uid);
    voteBusy = false;
  }
  async function scanPrivateServers() {
    if (!me || Date.now() - read('serversScanned', 0) < 864e5 || !isLeader()) return;
    write('serversScanned', Date.now());
    try {
      let cursor = '';
      for (let page = 0; page < 3; page++) {
        const r = await api(`https://games.roblox.com/v1/private-servers/my-private-servers?itemsPerPage=100&cursor=${encodeURIComponent(cursor)}`, undefined, { retries: 1 });
        (r.data || []).forEach((s) => notePlayed(s.universeId && String(s.universeId)));
        cursor = r.nextPageCursor;
        if (!cursor) break;
      }
    } catch { /* logged by api() */ }
  }

  /* ═════════ Badges ═════════ */
  // Roblox limits the awarded-dates endpoint hard, so everything learned is kept
  const badgeStore = read('badgeStore', {}), badgeJobs = new Map();
  const saveBadges = () => write('badgeStore', Object.fromEntries(Object.entries({ ...read('badgeStore', {}), ...badgeStore }).sort((a, b) => a[1].at - b[1].at).slice(-80)));
  function paintBadges(box, uid) {
    const data = badgeStore[uid];
    if (!data) return;
    const owned = data.list.filter((b) => data.owned[b.id]).length;
    $('[data-tabbtn="badges"] span', box).textContent = `${data.checked ? owned : '…'}/${data.list.length}`;
    const out = $('[data-tab="badges"]', box);
    setHtml(out, [...data.list].sort((a, b) => !!data.owned[b.id] - !!data.owned[a.id]).map((b) => {
      const got = data.owned[b.id];
      return `<a class="r2-badgerow ${got ? '' : 'off'}" href="/badges/${b.id}"><img alt="" loading="lazy" src="${esc(b.icon)}">
        <span><b>${esc(cleanText(b.name))}</b><small>${esc(got ? `${t('Earned')} ${relDate(got)}` : b.description || '')}</small></span></a>`;
    }).join('') || `<div class="r2-empty">${t('This game has no badges.')}</div>`);
  }
  async function fetchBadges(uid, repaint) {
    let data = badgeStore[uid];
    if (!data || Date.now() - data.at > 864e5) {
      const list = [];
      let cursor = '';
      for (let page = 0; page < 3; page++) {
        const r = await api(`https://badges.roblox.com/v1/universes/${uid}/badges?limit=100&sortOrder=Asc&cursor=${encodeURIComponent(cursor)}`, undefined, { retries: 2 });
        list.push(...r.data.filter((b) => b.enabled !== false).map((b) => ({ id: b.id, name: b.name, description: (b.description || '').slice(0, 200) })));
        cursor = r.nextPageCursor;
        if (!cursor) break;
      }
      for (const part of chunk(list, 100)) {
        const r = await api(`https://thumbnails.roblox.com/v1/badges/icons?badgeIds=${part.map((b) => b.id).join(',')}&size=150x150&format=Png`);
        const pictures = new Map(r.data.map((x) => [x.targetId, x.imageUrl]));
        part.forEach((b) => (b.icon = pictures.get(b.id)));
      }
      data = badgeStore[uid] = { list, owned: data?.owned || {}, checked: data?.checked || 0, at: Date.now() };
      saveBadges();
    }
    repaint();
    // earned badges stay earned: ask only about the missing ones, at most every 10 minutes
    if (!me || Date.now() - data.checked < 6e5) return;
    const missing = data.list.filter((b) => !data.owned[b.id]).map((b) => b.id);
    for (const part of chunk(missing, 100)) {
      const r = await api(`https://badges.roblox.com/v1/users/${me}/badges/awarded-dates?badgeIds=${part.join(',')}`, undefined, { retries: 2 });
      r.data.forEach((x) => (data.owned[x.badgeId] = x.awardedDate));
    }
    data.checked = Date.now();
    saveBadges();
    if (Object.keys(data.owned).length) notePlayed(uid);
    repaint();
  }
  async function showBadges(box, uid) {
    paintBadges(box, uid);
    if (!badgeJobs.has(uid)) badgeJobs.set(uid, fetchBadges(uid, () => pop && popCard?.r2.uid === uid && paintBadges(pop, uid)).finally(() => badgeJobs.delete(uid)));
    try { await badgeJobs.get(uid); paintBadges(box, uid); }
    catch { if (!badgeStore[uid]) $('[data-tab="badges"]', box).innerHTML = `<div class="r2-empty">${t('Badges did not load. Try again in a minute.')}</div>`; }
  }

  /* ═════════ Votes ═════════ */
  async function setVote(uid, value) {
    await checkVote(uid);
    const next = votes[uid]?.v === value ? null : value;
    try {
      await api(`https://games.roblox.com/v1/games/${uid}/user-votes`, { vote: next }, { method: 'PATCH', retries: 1 });
      votes[uid] = { v: next, at: Date.now() };
      write('votes', { ...read('votes', {}), [uid]: votes[uid] });
      schedule();
    } catch (e) { toast(t('Roblox did not accept the vote: {reason}', { reason: e.message })); }
  }

  /* ═════════ Full-page view of a section ═════════ */
  let lastLists = {}, fullSort = 'default', fullQuery = '';
  const fullKey = () => location.hash.match(/^#fb=(\w+)$/)?.[1];
  function openFull(key) {
    closePop();
    fullQuery = '';
    fullSort = 'default';
    limit = 60;
    history.pushState({ foxblox: true }, '', `#fb=${key}`);
    scrollTo(0, 0);
    schedule();
  }
  function closeFull() {
    if (history.state?.foxblox) history.back();
    else { history.replaceState(history.state, '', location.pathname); schedule(); }
  }
  addEventListener('popstate', () => { closePop(); schedule(); });
  addEventListener('hashchange', () => schedule());
  function sortItems(list) {
    const value = {
      online: (i) => games.get(i.uid)?.playing, rating: (i) => rating(games.get(i.uid)).pct, visits: (i) => games.get(i.uid)?.visits,
      updated: (i) => Date.parse(games.get(i.uid)?.updated), playtime: (i) => playtime[i.uid],
    }[fullSort];
    return value ? [...list].sort((a, b) => (value(b) || 0) - (value(a) || 0)) : list;
  }
  let fullView;
  function renderFull(key, items) {
    if (!fullView) {
      fullView = el('section', 'r2-sec r2-full', `<div class="r2-head"><button type="button" data-a="back">← ${t('Back')}</button><h2></h2>
        <input type="search" placeholder="${t('Game name')}" aria-label="${t('Filter by name')}">
        <select aria-label="${t('Sort')}">${[['default', t('Default order')], ['online', t('Players online')], ['rating', t('Rating')], ['visits', t('Visits')], ['updated', t('Last update')], ['playtime', t('Playtime')]].map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select>
        <button type="button" data-a="random">${t('Random game')}</button></div><div class="r2-grid"></div><button type="button" data-a="more">${t('Show more')}</button>`);
      $('input', fullView).oninput = (e) => { fullQuery = e.target.value.toLowerCase(); schedule(); };
      $('select', fullView).onchange = (e) => { fullSort = e.target.value; schedule(); };
      fullView.addEventListener('click', (e) => {
        const a = e.target.closest('button')?.dataset.a;
        if (a === 'back') closeFull();
        if (a === 'random') playRandom((lastLists[fullKey()] || []).map((i) => i.uid));
        if (a === 'more') { limit += 60; schedule(); }
      });
    }
    if (fullView.dataset.key !== key) {
      fullView.dataset.key = key;
      $('input', fullView).value = fullQuery;
      $('select', fullView).value = fullSort;
    }
    const found = sortItems(items.filter((i) => !fullQuery || (games.get(i.uid)?.name || i.name).toLowerCase().includes(fullQuery)));
    const shown = found.slice(0, limit);
    $('h2', fullView).textContent = `${SECTION_NAMES[key]} · ${found.length}`;
    setChildren($('.r2-grid', fullView), shown.map((i) => card(key, i, cfg.gridShape, 'full:')));
    $('[data-a="more"]', fullView).hidden = found.length <= limit;
    return shown;
  }
  function sectionMenu(key) {
    return [
      [t('Open full page'), () => openFull(key)],
      [t('Random game'), () => playRandom((lastLists[key] || []).map((i) => i.uid))],
    ];
  }

  /* ═════════ Startup ═════════ */
  applyStyle(); // apply right away, before Roblox styles, to avoid a white flash
  let route = '';
  function onRoute() {
    if (location.pathname === route) return;
    route = location.pathname;
    closePop();
    limit = 60;
    $$('.r2-gamepanel, .r2-private').forEach((e) => e.remove());
    gameFor = '';
    document.documentElement.classList.remove('r2-ready');
    applyStyle();
    if (me) loadFavorites();
    // fallback: show the stock page if the home blocks were not found
    setTimeout(() => document.documentElement.classList.add('r2-ready'), 4000);
    schedule();
  }
  function init() {
    userMeta = document.querySelector('meta[name="user-data"]')?.dataset || {};
    me = userMeta.userid;
    document.body.append(style); // now on top of Roblox styles
    initDock();
    renderDock();
    if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand(t('FoxBlox settings'), openSettings);
    new MutationObserver((list) => {
      // ignore our own changes inside .r2
      if (list.some((m) => !m.target.closest?.('.r2'))) schedule();
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
    syncTabs();
    log('info', `FoxBlox ${typeof GM_info === 'object' ? GM_info.script.version : ''}`, LANG, navigator.userAgent);
    addEventListener('error', (e) => { if (/foxblox/i.test(e.filename || '')) log('error', e.message); });
    setInterval(onRoute, 300);
    onRoute();
    if (me) {
      isLeader();
      setInterval(isLeader, 10000);
      loadFriends();
      startTimer();
      trackPlay();
      setInterval(trackPlay, 60000);
      setInterval(voteTick, 900);
      setTimeout(scanPrivateServers, 8000);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
