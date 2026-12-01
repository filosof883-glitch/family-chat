```html
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
    <meta name="theme-color" content="#050505">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="apple-mobile-web-app-title" content="Terra">
    <meta name="mobile-web-app-capable" content="yes">
    <title>Terra Browser</title>
    <!-- Подключение Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Подключение шрифтов Inter и Caveat (для рукописного логотипа в стиле фото) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <!-- Подключение иконок Lucide -->
    <script src="https://unpkg.com/lucide@latest"></script>
    
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        script: ['Caveat', 'cursive'],
                    },
                    colors: {
                        terra: {
                            bg: '#050505',
                            surface: '#1C1C1E',
                            surfaceHover: '#2C2C2E',
                            accent: '#F02D16',
                            accentHover: '#D6240F',
                            muted: '#8E8E93'
                        }
                    }
                }
            }
        }
    </script>
    <style>
        /* Кастомные стили для плавности и нативного ощущения приложения */
        body {
            background-color: #050505;
            color: #FFFFFF;
            overflow: hidden;
            user-select: none;
            -webkit-tap-highlight-color: transparent;
            padding-top: env(safe-area-inset-top);
            padding-bottom: env(safe-area-inset-bottom);
        }

        /* Скрытие полосы прокрутки для горизонтальных списков */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }

        /* Эффект матового стекла для плавающих панелей как на скриншоте */
        .glass-dock {
            background: rgba(28, 28, 30, 0.88);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.08);
        }

        /* Анимация появления модальных окон */
        @keyframes slideUp {
            from { transform: translateY(100%); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
            animation: slideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* Анимация индикатора загрузки страницы */
        @keyframes loadingBar {
            0% { width: 0%; opacity: 1; }
            50% { width: 70%; opacity: 1; }
            100% { width: 100%; opacity: 0; }
        }
        .loading-active {
            animation: loadingBar 0.8s ease-out forwards;
        }

        /* Анимация стартового экрана приложения (Splash Screen) */
        @keyframes pulseGlow {
            0%, 100% { transform: scale(1); opacity: 0.9; }
            50% { transform: scale(1.05); opacity: 1; }
        }
        .splash-logo {
            animation: pulseGlow 1.5s infinite ease-in-out;
        }
    </style>
</head>
<body class="h-screen w-screen flex flex-col justify-between bg-terra-bg text-white relative">

    <!-- ЭКРАН ЗАГРУЗКИ ПРИЛОЖЕНИЯ (SPLASH SCREEN) -->
    <div id="splash-screen" class="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center transition-opacity duration-500">
        <div class="w-24 h-24 rounded-[28px] bg-gradient-to-br from-terra-accent to-[#991506] flex items-center justify-center shadow-2xl shadow-terra-accent/40 mb-5 splash-logo">
            <span class="font-script text-5xl font-bold text-white transform -rotate-3">Terra</span>
        </div>
        <div class="text-xs tracking-[0.25em] uppercase text-terra-muted font-semibold">Mobile Browser App</div>
        <div class="w-32 h-1 bg-terra-surface rounded-full overflow-hidden mt-6">
            <div class="h-full bg-terra-accent rounded-full animate-[loadingBar_1.1s_ease-in-out_forwards]"></div>
        </div>
    </div>

    <!-- БАННЕР УСТАНОВКИ ПРИЛОЖЕНИЯ НА ЭКРАН ДОМОЙ -->
    <div id="install-banner" class="hidden fixed top-16 inset-x-4 z-40 max-w-md mx-auto bg-terra-surface/95 backdrop-blur-xl border border-terra-accent/40 rounded-3xl p-3.5 shadow-2xl flex items-center justify-between gap-3 animate-slide-up">
        <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-2xl bg-terra-accent flex items-center justify-center shrink-0">
                <span class="font-script text-2xl font-bold text-white">Terra</span>
            </div>
            <div>
                <div class="text-sm font-bold text-white leading-tight">Установить Terra</div>
                <div class="text-[11px] text-terra-muted">Добавить приложение на экран «Домой»</div>
            </div>
        </div>
        <div class="flex items-center gap-1.5">
            <button onclick="triggerAppInstall()" class="px-3.5 py-2 rounded-full bg-terra-accent hover:bg-terra-accentHover text-white text-xs font-semibold transition">
                Установить
            </button>
            <button onclick="dismissInstallBanner()" class="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-terra-muted">
                <i data-lucide="x" class="w-4 h-4"></i>
            </button>
        </div>
    </div>

    <!-- Линия прогресса загрузки сверху -->
    <div id="loading-bar" class="fixed top-0 left-0 h-1 bg-terra-accent z-50 w-0 pointer-events-none"></div>

    <!-- ВЕРХНЯЯ ПАНЕЛЬ (В стиле шапки с фото: слева меню, по центру логотип Terra, справа быстрое действие / AI) -->
    <header id="top-header" class="flex items-center justify-between px-4 pt-3 pb-2 z-20 shrink-0">
        <!-- Кнопка главного меню / настроек -->
        <button onclick="toggleModal('menu-modal')" class="w-11 h-11 rounded-full bg-terra-surface hover:bg-terra-surfaceHover active:scale-95 transition flex items-center justify-center text-white shadow-md" aria-label="Меню">
            <i data-lucide="menu" class="w-5 h-5"></i>
        </button>

        <!-- Рукописный логотип Terra как на фото -->
        <div onclick="goHome()" class="cursor-pointer flex items-center gap-1.5 group">
            <span class="font-script text-4xl font-bold tracking-wider text-white group-hover:text-terra-accent transition transform -rotate-2">Terra</span>
            <span id="incognito-badge" class="hidden text-[10px] uppercase font-bold tracking-wider bg-terra-surface text-terra-accent px-2 py-0.5 rounded-full border border-terra-accent/30">Инкогнито</span>
        </div>

        <!-- Правая акцентная круглая кнопка (как красная кнопка звонка на фото) -> Голосовой / ИИ поиск или Закладка -->
        <button onclick="toggleBookmarkCurrent()" id="top-action-btn" class="w-11 h-11 rounded-full bg-terra-accent hover:bg-terra-accentHover active:scale-95 transition flex items-center justify-center text-white shadow-lg shadow-terra-accent/30" aria-label="В избранное">
            <i id="top-action-icon" data-lucide="sparkles" class="w-5 h-5"></i>
        </button>
    </header>

    <!-- ОСНОВНАЯ РАБОЧАЯ ОБЛАСТЬ (Стартовая страница или WebView / Встроенные страницы) -->
    <main id="viewport" class="flex-1 overflow-y-auto no-scrollbar relative px-4 pb-36">
        
        <!-- 1. СТАРТОВАЯ СТРАНИЦА TERRA (Когда открыта новая вкладка) -->
        <div id="home-view" class="max-w-xl mx-auto pt-2 space-y-6">
            
            <!-- Баннер дня / Погода и быстрая сводка (в стиле большого скругленного баннера на фото) -->
            <div class="relative rounded-[28px] overflow-hidden bg-gradient-to-br from-[#2C2520] via-[#1C1C1E] to-[#121214] p-5 border border-white/10 shadow-xl">
                <div class="flex justify-between items-start">
                    <div>
                        <span class="inline-block text-[11px] font-semibold uppercase tracking-wider text-terra-accent bg-terra-accent/15 px-2.5 py-1 rounded-full mb-2">Terra Главная</span>
                        <h1 class="text-2xl font-bold leading-tight text-white">ИССЛЕДУЙТЕ СЕТЬ<br><span class="text-terra-muted font-normal text-lg">Быстро. Приватно. Стильно.</span></h1>
                    </div>
                    <div class="text-right bg-black/30 backdrop-blur-md px-3 py-2 rounded-2xl border border-white/5">
                        <div class="text-xl font-bold text-white flex items-center justify-end gap-1">
                            <i data-lucide="cloud-snow" class="w-5 h-5 text-terra-accent"></i> -6°
                        </div>
                        <div class="text-[11px] text-terra-muted">Минск • Ясно</div>
                    </div>
                </div>

                <!-- Мини-пагинация и кнопки как на баннере с фото -->
                <div class="mt-6 flex items-center justify-between">
                    <div class="flex items-center gap-1.5">
                        <span class="w-6 h-1.5 rounded-full bg-white"></span>
                        <span class="w-1.5 h-1.5 rounded-full bg-white/30"></span>
                        <span class="w-1.5 h-1.5 rounded-full bg-white/30"></span>
                    </div>
                    <div class="flex items-center gap-2">
                        <button onclick="openSmartSummary()" class="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium backdrop-blur-md transition flex items-center gap-1.5">
                            <i data-lucide="zap" class="w-3.5 h-3.5 text-terra-accent"></i> Сводка дня
                        </button>
                    </div>
                </div>
            </div>

            <!-- Горизонтальные пилюли быстрого доступа (Стиль категорий "Осеннее меню", "Завтраки" с фото) -->
            <div>
                <div class="flex items-center justify-between mb-3">
                    <h2 class="text-lg font-bold text-white">Быстрый доступ</h2>
                    <button onclick="toggleModal('bookmarks-modal')" class="text-xs text-terra-muted hover:text-white flex items-center gap-1 transition">
                        Все закладки <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
                    </button>
                </div>

                <div id="quick-pills" class="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
                    <!-- Генерируется через JS -->
                </div>
            </div>

            <!-- Популярные сайты / Рекомендации (Карточки в стиле "Новые блюда" с фото) -->
            <div>
                <h2 class="text-lg font-bold text-white mb-3">Рекомендуемое</h2>
                <div id="recommendations-list" class="space-y-3">
                    <!-- Карточка 1: Terra Pizza (Отсылка к фото) -->
                    <div onclick="navigateTo('https://terrapizza.by')" class="bg-terra-surface/70 hover:bg-terra-surface active:scale-[0.99] transition p-3 rounded-[24px] flex items-center gap-3.5 cursor-pointer border border-white/5">
                        <div class="w-20 h-20 rounded-2xl bg-gradient-to-tr from-terra-accent to-orange-500 flex flex-col items-center justify-center shrink-0 relative overflow-hidden">
                            <span class="absolute top-1.5 left-1.5 bg-emerald-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">TOP</span>
                            <span class="font-script text-2xl font-bold text-white">Terra</span>
                        </div>
                        <div class="flex-1 min-w-0">
                            <div class="flex items-center justify-between gap-2">
                                <h3 class="font-semibold text-white text-sm truncate">Terra Pizza — Доставка и меню</h3>
                                <span class="text-[11px] text-terra-muted shrink-0">terrapizza.by</span>
                            </div>
                            <p class="text-xs text-terra-muted line-clamp-2 mt-1">Осеннее меню, пицца на тонком тесте, паста, закуски и быстрая доставка по городу.</p>
                            <div class="flex items-center gap-1 mt-1.5 text-[11px] text-orange-400">
                                <i data-lucide="flame" class="w-3 h-3"></i> Фирменный портал
                            </div>
                        </div>
                    </div>

                    <!-- Карточка 2: Википедия -->
                    <div onclick="navigateTo('https://ru.wikipedia.org')" class="bg-terra-surface/70 hover:bg-terra-surface active:scale-[0.99] transition p-3 rounded-[24px] flex items-center gap-3.5 cursor-pointer border border-white/5">
                        <div class="w-20 h-20 rounded-2xl bg-[#262629] flex items-center justify-center shrink-0 relative">
                            <span class="absolute top-1.5 left-1.5 bg-blue-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">INFO</span>
                            <i data-lucide="book-open" class="w-8 h-8 text-white"></i>
                        </div>
                        <div class="flex-1 min-w-0">
                            <div class="flex items-center justify-between gap-2">
                                <h3 class="font-semibold text-white text-sm truncate">Википедия — Свободная энциклопедия</h3>
                                <span class="text-[11px] text-terra-muted shrink-0">wikipedia.org</span>
                            </div>
                            <p class="text-xs text-terra-muted line-clamp-2 mt-1">Миллионы статей на русском языке: наука, история, технологии, искусство и биографии.</p>
                            <div class="flex items-center gap-1 mt-1.5 text-[11px] text-terra-muted">
                                <i data-lucide="globe" class="w-3 h-3"></i> Открытая база знаний
                            </div>
                        </div>
                    </div>

                    <!-- Карточка 3: Встроенный Terra AI Помощник -->
                    <div onclick="toggleModal('ai-modal')" class="bg-terra-surface/70 hover:bg-terra-surface active:scale-[0.99] transition p-3 rounded-[24px] flex items-center gap-3.5 cursor-pointer border border-terra-accent/20">
                        <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2C1614] to-terra-surface flex items-center justify-center shrink-0 relative border border-terra-accent/30">
                            <span class="absolute top-1.5 left-1.5 bg-terra-accent text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">AI</span>
                            <i data-lucide="bot" class="w-8 h-8 text-terra-accent"></i>
                        </div>
                        <div class="flex-1 min-w-0">
                            <div class="flex items-center justify-between gap-2">
                                <h3 class="font-semibold text-white text-sm truncate">Terra AI Ассистент</h3>
                                <span class="text-[11px] text-terra-accent shrink-0">Встроено</span>
                            </div>
                            <p class="text-xs text-terra-muted line-clamp-2 mt-1">Умный помощник прямо в браузере: ответит на вопросы, переведет текст или напишет код.</p>
                            <div class="flex items-center gap-1 mt-1.5 text-[11px] text-terra-accent">
                                <i data-lucide="sparkles" class="w-3 h-3"></i> Нажмите, чтобы спросить
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 2. ОБЛАСТЬ ПРОСМОТРА ВЕБ-СТРАНИЦЫ (Iframe + Встроенный Поисковик Terra + Заглушка) -->
        <div id="web-view" class="hidden fixed inset-x-0 top-[60px] bottom-[132px] bg-white rounded-t-[28px] overflow-hidden shadow-2xl z-10 flex flex-col">
            <!-- Панель предупреждения / режима чтения -->
            <div id="iframe-banner" class="bg-terra-surface text-white px-4 py-2 text-xs flex items-center justify-between border-b border-white/10">
                <div class="flex items-center gap-2 truncate">
                    <i data-lucide="shield-check" class="w-4 h-4 text-emerald-400 shrink-0"></i>
                    <span id="page-status-text" class="truncate text-terra-muted">Защищенное соединение • Блокировка трекеров активна</span>
                </div>
                <button onclick="openExternalFallback()" class="text-terra-accent font-medium shrink-0 ml-2 hover:underline">
                    Открыть в новом окне ↗
                </button>
            </div>
            
            <!-- Контейнер Iframe и Встроенного Поиска -->
            <div class="relative flex-1 w-full h-full bg-[#121214]">
                <iframe id="browser-frame" class="w-full h-full border-0 bg-white" sandbox="allow-same-origin allow-scripts allow-popups allow-forms"></iframe>
                
                <!-- ВСТРОЕННАЯ ПОИСКОВАЯ ВЫДАЧА TERRA SEARCH (Мгновенные результаты + ИИ) -->
                <div id="search-results-view" class="hidden absolute inset-0 bg-terra-bg text-white p-4 sm:p-6 overflow-y-auto no-scrollbar">
                    <div class="max-w-xl mx-auto space-y-4 pb-10">
                        <div class="flex items-center justify-between bg-terra-surface px-4 py-2.5 rounded-2xl border border-white/10">
                            <div class="flex items-center gap-2 min-w-0">
                                <i data-lucide="search" class="w-4 h-4 text-terra-accent shrink-0"></i>
                                <span id="search-query-display" class="text-sm font-semibold truncate">Поиск</span>
                            </div>
                            <span id="search-engine-badge" class="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-terra-accent/20 text-terra-accent shrink-0">Terra Search</span>
                        </div>

                        <!-- Быстрый ИИ-ответ сверху выдачи -->
                        <div id="search-ai-overview" class="bg-gradient-to-br from-[#261816] to-terra-surface p-4 rounded-3xl border border-terra-accent/30 space-y-2">
                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-1.5 text-xs font-bold text-terra-accent">
                                    <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Быстрый ответ Terra
                                </div>
                                <span id="search-ai-status" class="text-[10px] text-terra-muted">Загрузка...</span>
                            </div>
                            <div id="search-ai-text" class="text-xs sm:text-sm text-white/90 leading-relaxed">Подбираем ответ по вашему запросу...</div>
                        </div>

                        <!-- Список найденных сайтов и прямых переходов -->
                        <div id="search-links-container" class="space-y-2.5"></div>
                    </div>
                </div>

                <!-- Встроенный ридер / переход, если сайт запретил X-Frame-Options -->
                <div id="reader-fallback" class="hidden absolute inset-0 bg-terra-bg text-white p-6 overflow-y-auto flex flex-col items-center justify-center text-center">
                    <div class="w-16 h-16 rounded-full bg-terra-surface flex items-center justify-center mb-4 text-terra-accent border border-white/10">
                        <i data-lucide="globe" class="w-8 h-8"></i>
                    </div>
                    <h3 id="fallback-title" class="text-xl font-bold mb-1">Сайт готов к открытию</h3>
                    <p id="fallback-url-display" class="text-xs text-terra-accent mb-3 truncate max-w-xs"></p>
                    <p id="fallback-desc" class="text-xs sm:text-sm text-terra-muted max-w-md mb-6 leading-relaxed">
                        Этот сайт защищен от встраивания в мини-окно браузера. Нажмите кнопку ниже, чтобы открыть его на весь экран, или прочитайте краткую сводку о сайте.
                    </p>
                    <div class="flex flex-wrap justify-center gap-3 w-full max-w-sm">
                        <a id="fallback-direct-link" href="#" target="_blank" rel="noopener noreferrer" class="w-full py-3.5 px-5 rounded-full bg-terra-accent hover:bg-terra-accentHover text-white text-sm font-semibold transition flex items-center justify-center gap-2 shadow-lg shadow-terra-accent/25">
                            Открыть сайт на весь экран <i data-lucide="external-link" class="w-4 h-4"></i>
                        </a>
                        <button onclick="askAiAboutUrl()" class="w-full py-3 px-5 rounded-full bg-terra-surface hover:bg-terra-surfaceHover text-white text-xs font-medium transition flex items-center justify-center gap-2 border border-white/10">
                            <i data-lucide="sparkles" class="w-4 h-4 text-terra-accent"></i> Что на этом сайте? (Terra AI)
                        </button>
                    </div>
                </div>
            </div>
        </div>

    </main>

    <!-- НИЖНИЙ ПЛАВАЮЩИЙ ДОК И АДРЕСНАЯ СТРОКА (Точно повторяет архитектуру скриншота!) -->
    <footer class="fixed bottom-0 inset-x-0 z-30 px-3 pb-3 pt-2 bg-gradient-to-t from-black via-black/95 to-transparent flex flex-col items-center gap-2.5">
        
        <!-- 1. Плавающая пилюля быстрых действий (Как красная кнопка "Меню" + 3 круглые иконки на фото) -->
        <div class="glass-dock rounded-full p-1.5 flex items-center gap-1.5 shadow-2xl">
            <!-- Главная акцентная пилюля (На фото: красная пилюля с иконкой и текстом) -->
            <button onclick="focusUrlInput()" class="bg-terra-accent hover:bg-terra-accentHover active:scale-95 transition text-white px-5 py-2.5 rounded-full flex items-center gap-2 font-semibold text-sm shadow-lg shadow-terra-accent/25">
                <i data-lucide="search" class="w-4 h-4"></i>
                <span>Поиск</span>
            </button>

            <!-- Круглая кнопка 1: Вперед / Обновить -->
            <button onclick="reloadOrForward()" id="btn-forward" class="w-10 h-10 rounded-full bg-terra-surface hover:bg-terra-surfaceHover active:scale-95 transition flex items-center justify-center text-white" title="Обновить / Вперед">
                <i data-lucide="rotate-cw" class="w-4 h-4"></i>
            </button>

            <!-- Круглая кнопка 2: Избранное / Закладки (Звездочка как на фото) -->
            <button onclick="toggleModal('bookmarks-modal')" class="w-10 h-10 rounded-full bg-terra-surface hover:bg-terra-surfaceHover active:scale-95 transition flex items-center justify-center text-white" title="Закладки">
                <i data-lucide="star" class="w-4 h-4"></i>
            </button>

            <!-- Круглая кнопка 3: Загрузки и История (Иконка корзины/загрузок как на фото) -->
            <button onclick="toggleModal('downloads-modal')" class="w-10 h-10 rounded-full bg-terra-surface hover:bg-terra-surfaceHover active:scale-95 transition flex items-center justify-center text-white relative" title="Загрузки и История">
                <i data-lucide="download" class="w-4 h-4"></i>
                <span id="download-dot" class="hidden absolute top-2 right-2 w-2 h-2 rounded-full bg-terra-accent"></span>
            </button>
        </div>

        <!-- 2. Адресная строка (Как плашка "← terrapizza.by ⋮" на фото) -->
        <div class="w-full max-w-xl bg-terra-surface rounded-full px-3.5 py-2 flex items-center gap-2.5 border border-white/10 shadow-lg">
            <!-- Кнопка Назад -->
            <button onclick="goBack()" id="btn-back" class="w-8 h-8 rounded-full hover:bg-white/10 active:scale-90 transition flex items-center justify-center text-white shrink-0 disabled:opacity-30" title="Назад">
                <i data-lucide="arrow-left" class="w-5 h-5"></i>
            </button>

            <!-- Поле ввода URL / Поискового запроса -->
            <form onsubmit="handleUrlSubmit(event)" class="flex-1 flex items-center min-w-0">
                <i id="lock-icon" data-lucide="lock" class="w-3.5 h-3.5 text-emerald-400 mr-2 shrink-0 hidden"></i>
                <input 
                    type="text" 
                    id="url-input" 
                    placeholder="Введите адрес или запрос..." 
                    autocomplete="off"
                    class="w-full bg-transparent text-center focus:text-left text-sm font-medium text-white placeholder-terra-muted focus:outline-none truncate"
                >
            </form>

            <!-- Кнопка очистить (появляется при вводе) -->
            <button type="button" id="clear-url-btn" onclick="clearUrlInput()" class="hidden w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-terra-muted">
                <i data-lucide="x" class="w-4 h-4"></i>
            </button>

            <!-- Кнопка три точки (Меню страницы) -->
            <button onclick="toggleModal('page-options-modal')" class="w-8 h-8 rounded-full hover:bg-white/10 active:scale-90 transition flex items-center justify-center text-white shrink-0" title="Действия">
                <i data-lucide="more-vertical" class="w-5 h-5"></i>
            </button>
        </div>

        <!-- 3. Самая нижняя навигационная панель браузера (Как иконки Домой, Центр, Вкладки в самом низу фото) -->
        <div class="w-full max-w-xl flex items-center justify-around pt-1 pb-0.5 text-white">
            <!-- Домой -->
            <button onclick="goHome()" class="p-2 rounded-xl hover:bg-white/10 active:scale-90 transition flex flex-col items-center" title="Домой">
                <i data-lucide="home" class="w-5 h-5"></i>
            </button>

            <!-- Центральная фирменная кнопка Terra AI / Голосовой ввод -->
            <button onclick="toggleModal('ai-modal')" class="p-2 rounded-xl hover:bg-white/10 active:scale-90 transition flex flex-col items-center relative" title="Terra AI">
                <div class="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center">
                    <div class="w-2.5 h-2.5 rounded-full bg-terra-accent"></div>
                </div>
            </button>

            <!-- Менеджер вкладок (Счетчик вкладок) -->
            <button onclick="toggleModal('tabs-modal')" class="p-2 rounded-xl hover:bg-white/10 active:scale-90 transition flex items-center justify-center relative" title="Вкладки">
                <div class="w-6 h-6 rounded-md border-2 border-white flex items-center justify-center text-[11px] font-bold" id="tab-count-badge">
                    1
                </div>
            </button>
        </div>
    </footer>

    <!-- ==================== МОДАЛЬНЫЕ ОКНА (Вкладки, Закладки, История, ИИ, Настройки) ==================== -->

    <!-- 1. МЕНЕДЖЕР ВКЛАДОК -->
    <div id="tabs-modal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end">
        <div class="bg-[#141416] rounded-t-[32px] p-5 max-h-[85vh] flex flex-col border-t border-white/10 animate-slide-up">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-2">
                    <h3 class="text-lg font-bold">Открытые вкладки</h3>
                    <span id="modal-tab-count" class="bg-terra-surface text-xs px-2.5 py-0.5 rounded-full text-terra-muted">1</span>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="toggleIncognito()" id="incognito-toggle-btn" class="px-3 py-1.5 rounded-full bg-terra-surface text-xs font-medium flex items-center gap-1.5 hover:bg-terra-surfaceHover transition">
                        <i data-lucide="glasses" class="w-3.5 h-3.5"></i> Инкогнито
                    </button>
                    <button onclick="closeAllModals()" class="w-8 h-8 rounded-full bg-terra-surface flex items-center justify-center">
                        <i data-lucide="x" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>

            <!-- Сетка вкладок -->
            <div id="tabs-grid" class="grid grid-cols-2 gap-3 overflow-y-auto no-scrollbar pb-4 flex-1">
                <!-- Генерируется через JS -->
            </div>

            <!-- Кнопка новой вкладки -->
            <div class="pt-3 border-t border-white/10 flex gap-3">
                <button onclick="createNewTab()" class="flex-1 py-3.5 rounded-full bg-terra-accent hover:bg-terra-accentHover text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-terra-accent/25 transition">
                    <i data-lucide="plus" class="w-4 h-4"></i> Новая вкладка
                </button>
                <button onclick="closeAllTabs()" class="px-4 py-3.5 rounded-full bg-terra-surface hover:bg-terra-surfaceHover text-terra-muted hover:text-white text-sm font-medium transition">
                    Закрыть все
                </button>
            </div>
        </div>
    </div>

    <!-- 2. ЗАКЛАДКИ -->
    <div id="bookmarks-modal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end">
        <div class="bg-[#141416] rounded-t-[32px] p-5 max-h-[80vh] flex flex-col border-t border-white/10 animate-slide-up">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold flex items-center gap-2">
                    <i data-lucide="star" class="w-5 h-5 text-terra-accent"></i> Избранное
                </h3>
                <button onclick="closeAllModals()" class="w-8 h-8 rounded-full bg-terra-surface flex items-center justify-center">
                    <i data-lucide="x" class="w-4 h-4"></i>
                </button>
            </div>

            <!-- Добавить текущую страницу в закладки -->
            <button onclick="addCurrentToBookmarks()" class="w-full mb-4 py-3 px-4 rounded-2xl bg-terra-surface hover:bg-terra-surfaceHover flex items-center justify-between text-sm transition border border-white/5">
                <span class="flex items-center gap-2.5 font-medium">
                    <i data-lucide="bookmark-plus" class="w-4 h-4 text-terra-accent"></i> Добавить текущую страницу
                </span>
                <span class="text-xs text-terra-muted">+ Сохранить</span>
            </button>

            <div id="bookmarks-list" class="space-y-2.5 overflow-y-auto no-scrollbar pb-4">
                <!-- Генерируется через JS -->
            </div>
        </div>
    </div>

    <!-- 3. ИСТОРИЯ ПРОСМОТРОВ -->
    <div id="history-modal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end">
        <div class="bg-[#141416] rounded-t-[32px] p-5 max-h-[80vh] flex flex-col border-t border-white/10 animate-slide-up">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold flex items-center gap-2">
                    <i data-lucide="clock" class="w-5 h-5 text-terra-accent"></i> История посещений
                </h3>
                <div class="flex items-center gap-2">
                    <button onclick="clearHistory()" class="text-xs text-terra-accent hover:underline px-2 py-1">Очистить</button>
                    <button onclick="closeAllModals()" class="w-8 h-8 rounded-full bg-terra-surface flex items-center justify-center">
                        <i data-lucide="x" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>

            <div id="history-list" class="space-y-2 overflow-y-auto no-scrollbar pb-4">
                <!-- Генерируется через JS -->
            </div>
        </div>
    </div>

    <!-- 4. TERRA AI АССИСТЕНТ (Встроенный ИИ-поиск и чат) -->
    <div id="ai-modal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end">
        <div class="bg-[#141416] rounded-t-[32px] p-5 h-[82vh] flex flex-col border-t border-white/10 animate-slide-up">
            <div class="flex items-center justify-between pb-3 border-b border-white/10">
                <div class="flex items-center gap-2.5">
                    <div class="w-9 h-9 rounded-full bg-terra-accent flex items-center justify-center text-white">
                        <i data-lucide="sparkles" class="w-5 h-5"></i>
                    </div>
                    <div>
                        <h3 class="text-base font-bold leading-none">Terra AI</h3>
                        <span class="text-[11px] text-terra-muted">Умный поиск и ассистент</span>
                    </div>
                </div>
                <button onclick="closeAllModals()" class="w-8 h-8 rounded-full bg-terra-surface flex items-center justify-center">
                    <i data-lucide="x" class="w-4 h-4"></i>
                </button>
            </div>

            <!-- Сообщения чата -->
            <div id="ai-chat-messages" class="flex-1 overflow-y-auto no-scrollbar py-4 space-y-3">
                <div class="bg-terra-surface p-3.5 rounded-2xl rounded-tl-sm text-sm text-white/90 max-w-[85%]">
                    Привет! Я <b>Terra AI</b>. Спросите меня о чем угодно, попросите найти информацию в интернете или перевести текст.
                </div>
            </div>

            <!-- Быстрые подсказки -->
            <div class="flex gap-2 overflow-x-auto no-scrollbar py-2 shrink-0">
                <button type="button" onclick="sendQuickAiPrompt('Что интересного посмотреть сегодня?')" class="shrink-0 text-xs bg-terra-surface hover:bg-terra-surfaceHover px-3 py-1.5 rounded-full text-terra-muted hover:text-white transition">Что посмотреть?</button>
                <button type="button" onclick="sendQuickAiPrompt('Какие главные новости технологий сегодня?')" class="shrink-0 text-xs bg-terra-surface hover:bg-terra-surfaceHover px-3 py-1.5 rounded-full text-terra-muted hover:text-white transition">Новости IT</button>
                <button type="button" onclick="sendQuickAiPrompt('Придумай идею для ужина')" class="shrink-0 text-xs bg-terra-surface hover:bg-terra-surfaceHover px-3 py-1.5 rounded-full text-terra-muted hover:text-white transition">Идея ужина</button>
            </div>

            <!-- Поле ввода сообщения для Terra AI -->
            <form onsubmit="handleAiSubmit(event)" class="pt-2 flex items-center gap-2 shrink-0">
                <input 
                    type="text" 
                    id="ai-input" 
                    placeholder="Задайте вопрос Terra AI..." 
                    autocomplete="off"
                    class="flex-1 bg-terra-surface text-white placeholder-terra-muted text-sm px-4 py-3 rounded-full border border-white/10 focus:outline-none focus:border-terra-accent"
                >
                <button type="submit" class="w-11 h-11 rounded-full bg-terra-accent hover:bg-terra-accentHover active:scale-95 transition flex items-center justify-center text-white shrink-0 shadow-lg shadow-terra-accent/25">
                    <i data-lucide="send" class="w-4 h-4"></i>
                </button>
            </form>
        </div>
    </div>

    <!-- 5. ГЛАВНОЕ МЕНЮ БРАУЗЕРА (Настройки, AdBlock, Поисковик, Установка App) -->
    <div id="menu-modal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end">
        <div class="bg-[#141416] rounded-t-[32px] p-5 border-t border-white/10 animate-slide-up space-y-4">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <span class="font-script text-3xl font-bold text-white">Terra</span>
                    <span class="text-xs text-terra-accent bg-terra-accent/15 border border-terra-accent/30 px-2.5 py-0.5 rounded-full font-semibold">App v3.0</span>
                </div>
                <button onclick="closeAllModals()" class="w-8 h-8 rounded-full bg-terra-surface flex items-center justify-center">
                    <i data-lucide="x" class="w-4 h-4"></i>
                </button>
            </div>

            <!-- Кнопка установки приложения на устройство -->
            <button onclick="triggerAppInstall()" class="w-full p-3.5 rounded-2xl bg-gradient-to-r from-terra-accent to-[#C9200C] text-white flex items-center justify-between shadow-lg shadow-terra-accent/20 active:scale-[0.99] transition">
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-black/25 flex items-center justify-center">
                        <i data-lucide="smartphone" class="w-5 h-5"></i>
                    </div>
                    <div class="text-left">
                        <div class="text-sm font-bold">Установить как приложение</div>
                        <div class="text-[11px] text-white/80">Работает полноэкранно без рамок</div>
                    </div>
                </div>
                <i data-lucide="arrow-down-to-line" class="w-5 h-5"></i>
            </button>

            <!-- Сетка быстрых переключателей -->
            <div class="grid grid-cols-2 gap-3">
                <!-- Блокировщик рекламы -->
                <button onclick="toggleSetting('adblock')" id="setting-adblock" class="p-3.5 rounded-2xl bg-terra-surface flex items-center justify-between border border-emerald-500/30">
                    <div class="flex items-center gap-2.5">
                        <i data-lucide="shield" class="w-5 h-5 text-emerald-400"></i>
                        <div class="text-left">
                            <div class="text-xs font-semibold">Terra Shield</div>
                            <div class="text-[10px] text-emerald-400" id="adblock-status">Включен (142)</div>
                        </div>
                    </div>
                </button>

                <!-- Режим Инкогнито -->
                <button onclick="toggleIncognito(); closeAllModals();" class="p-3.5 rounded-2xl bg-terra-surface flex items-center justify-between border border-white/5">
                    <div class="flex items-center gap-2.5">
                        <i data-lucide="glasses" class="w-5 h-5 text-terra-accent"></i>
                        <div class="text-left">
                            <div class="text-xs font-semibold">Инкогнито</div>
                            <div class="text-[10px] text-terra-muted" id="incognito-menu-status">Выключен</div>
                        </div>
                    </div>
                </button>
            </div>

            <!-- Выбор поисковой системы -->
            <div class="bg-terra-surface p-3.5 rounded-2xl space-y-2.5">
                <div class="text-xs font-semibold text-terra-muted">Поисковая система по умолчанию</div>
                <div class="grid grid-cols-3 gap-2" id="search-engine-selector">
                    <button onclick="setSearchEngine('google')" data-engine="google" class="engine-btn py-2 rounded-xl text-xs font-medium bg-terra-accent text-white transition">Google</button>
                    <button onclick="setSearchEngine('yandex')" data-engine="yandex" class="engine-btn py-2 rounded-xl text-xs font-medium bg-black/40 text-terra-muted hover:text-white transition">Яндекс</button>
                    <button onclick="setSearchEngine('duckduckgo')" data-engine="duckduckgo" class="engine-btn py-2 rounded-xl text-xs font-medium bg-black/40 text-terra-muted hover:text-white transition">DuckDuckGo</button>
                </div>
            </div>

            <!-- Дополнительные действия -->
            <div class="grid grid-cols-4 gap-2 pt-1">
                <button onclick="toggleModal('history-modal')" class="py-3 rounded-2xl bg-terra-surface hover:bg-terra-surfaceHover flex flex-col items-center gap-1.5 text-[11px]">
                    <i data-lucide="clock" class="w-4 h-4 text-white"></i> История
                </button>
                <button onclick="toggleModal('downloads-modal')" class="py-3 rounded-2xl bg-terra-surface hover:bg-terra-surfaceHover flex flex-col items-center gap-1.5 text-[11px]">
                    <i data-lucide="download" class="w-4 h-4 text-white"></i> Файлы
                </button>
                <button onclick="copyCurrentUrl(); closeAllModals();" class="py-3 rounded-2xl bg-terra-surface hover:bg-terra-surfaceHover flex flex-col items-center gap-1.5 text-[11px]">
                    <i data-lucide="copy" class="w-4 h-4 text-white"></i> Ссылка
                </button>
                <button onclick="toggleReaderMode()" class="py-3 rounded-2xl bg-terra-surface hover:bg-terra-surfaceHover flex flex-col items-center gap-1.5 text-[11px]">
                    <i data-lucide="file-text" class="w-4 h-4 text-white"></i> Чтение
                </button>
            </div>
        </div>
    </div>

    <!-- 7. МЕНЕДЖЕР ЗАГРУЗОК И ОФЛАЙН-СТРАНИЦ (Приложение) -->
    <div id="downloads-modal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end">
        <div class="bg-[#141416] rounded-t-[32px] p-5 max-h-[80vh] flex flex-col border-t border-white/10 animate-slide-up">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold flex items-center gap-2">
                    <i data-lucide="download" class="w-5 h-5 text-terra-accent"></i> Загрузки приложения
                </h3>
                <button onclick="closeAllModals()" class="w-8 h-8 rounded-full bg-terra-surface flex items-center justify-center">
                    <i data-lucide="x" class="w-4 h-4"></i>
                </button>
            </div>

            <button onclick="saveCurrentPageOffline()" class="w-full mb-4 py-3 px-4 rounded-2xl bg-terra-surface hover:bg-terra-surfaceHover flex items-center justify-between text-sm transition border border-white/5">
                <span class="flex items-center gap-2.5 font-medium">
                    <i data-lucide="file-down" class="w-4 h-4 text-terra-accent"></i> Сохранить текущую страницу офлайн
                </span>
                <span class="text-xs text-terra-muted">HTML</span>
            </button>

            <div id="downloads-list" class="space-y-2.5 overflow-y-auto no-scrollbar pb-4">
                <!-- Генерируется через JS -->
            </div>
        </div>
    </div>

    <!-- 8. ИНСТРУКЦИЯ ПО УСТАНОВКЕ НА ЭКРАН СМАРТФОНА (iOS / Android) -->
    <div id="install-guide-modal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end" onclick="if(event.target===this) closeAllModals()">
        <div class="bg-[#141416] rounded-t-[32px] p-6 border-t border-white/10 animate-slide-up space-y-4">
            <div class="flex items-center justify-between">
                <h3 class="text-lg font-bold">Установка Terra на телефон</h3>
                <button onclick="closeAllModals()" class="w-8 h-8 rounded-full bg-terra-surface flex items-center justify-center">
                    <i data-lucide="x" class="w-4 h-4"></i>
                </button>
            </div>
            <p class="text-xs text-terra-muted leading-relaxed">
                Чтобы запускать <b>Terra</b> как полноценное приложение с иконкой на экране «Домой»:
            </p>
            <div class="space-y-2.5 text-xs">
                <div class="p-3 rounded-2xl bg-terra-surface flex items-start gap-3">
                    <span class="w-6 h-6 rounded-full bg-terra-accent text-white font-bold flex items-center justify-center shrink-0">1</span>
                    <div><b>Откройте в системном браузере:</b> нажмите на три точки <span class="text-white font-bold">•••</span> в правом верхнем углу экрана предпросмотра и выберите <b>«Открыть в браузере»</b> (Chrome / Safari).</div>
                </div>
                <div class="p-3 rounded-2xl bg-terra-surface flex items-start gap-3">
                    <span class="w-6 h-6 rounded-full bg-terra-accent text-white font-bold flex items-center justify-center shrink-0">2</span>
                    <div><b>Добавьте на главный экран:</b> в меню Chrome (<span class="text-white font-bold">⋮</span>) или Safari («Поделиться») нажмите <b>«На экран „Домой“»</b> / <b>«Установить приложение»</b> — иконка <b>Terra</b> появится на рабочем столе.</div>
                </div>
            </div>
            <div class="space-y-2 pt-1">
                <button onclick="downloadStandaloneApp()" class="w-full py-3.5 rounded-full bg-terra-accent hover:bg-terra-accentHover text-white text-sm font-semibold transition flex items-center justify-center gap-2 shadow-lg shadow-terra-accent/25">
                    <i data-lucide="download" class="w-4 h-4"></i> Скачать файл Terra.html
                </button>
                <button onclick="copyAppSourceCode()" class="w-full py-3 rounded-full bg-terra-surface hover:bg-terra-surfaceHover text-white text-xs font-medium transition flex items-center justify-center gap-2 border border-white/10">
                    <i data-lucide="copy" class="w-4 h-4 text-terra-accent"></i> Скопировать код приложения
                </button>
            </div>
        </div>
    </div>

    <!-- 6. ОПЦИИ ТЕКУЩЕЙ СТРАНИЦЫ (Три точки в адресной строке) -->
    <div id="page-options-modal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end" onclick="if(event.target===this) closeAllModals()">
        <div class="bg-[#141416] rounded-t-[32px] p-5 border-t border-white/10 animate-slide-up space-y-2">
            <div class="w-10 h-1 bg-white/20 rounded-full mx-auto mb-3"></div>
            <button onclick="reloadPage(); closeAllModals();" class="w-full p-3.5 rounded-2xl hover:bg-terra-surface flex items-center gap-3 text-sm transition">
                <i data-lucide="rotate-cw" class="w-4 h-4 text-terra-accent"></i> Обновить страницу
            </button>
            <button onclick="addCurrentToBookmarks(); closeAllModals();" class="w-full p-3.5 rounded-2xl hover:bg-terra-surface flex items-center gap-3 text-sm transition">
                <i data-lucide="star" class="w-4 h-4 text-terra-accent"></i> Добавить в закладки
            </button>
            <button onclick="shareCurrentPage()" class="w-full p-3.5 rounded-2xl hover:bg-terra-surface flex items-center gap-3 text-sm transition">
                <i data-lucide="share-2" class="w-4 h-4 text-terra-accent"></i> Поделиться ссылкой
            </button>
            <button onclick="createNewTab()" class="w-full p-3.5 rounded-2xl hover:bg-terra-surface flex items-center gap-3 text-sm transition">
                <i data-lucide="plus-square" class="w-4 h-4 text-terra-accent"></i> Новая вкладка
            </button>
        </div>
    </div>

    <!-- УВЕДОМЛЕНИЕ (TOAST) -->
    <div id="toast" class="fixed top-16 left-1/2 -translate-x-1/2 z-[60] bg-terra-surface text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-2xl border border-white/10 opacity-0 pointer-events-none transition-opacity duration-300">
        Уведомление
    </div>

    <script>
        // ==================== СОСТОЯНИЕ БРАУЗЕРА TERRA ====================
        const state = {
            tabs: [
                { id: 1, title: 'Новая вкладка', url: '', history: [''], historyIndex: 0 }
            ],
            activeTabId: 1,
            bookmarks: [
                { title: 'Terra Pizza', url: 'https://terrapizza.by', icon: 'utensils', color: 'bg-terra-accent' },
                { title: 'Википедия', url: 'https://ru.wikipedia.org', icon: 'book-open', color: 'bg-zinc-700' },
                { title: 'YouTube', url: 'https://www.youtube.com', icon: 'play', color: 'bg-red-600' },
                { title: 'GitHub', url: 'https://github.com', icon: 'code', color: 'bg-neutral-800' },
                { title: 'Погода', url: 'https://www.gismeteo.by', icon: 'cloud-sun', color: 'bg-sky-600' }
            ],
            history: [],
            downloads: [
                { name: 'Terra_Autumn_Menu_2026.pdf', size: '2.4 MB', time: 'Сегодня', type: 'file-text' },
                { name: 'Terra_App_Welcome_Pack.zip', size: '14.8 MB', time: 'Вчера', type: 'archive' }
            ],
            incognito: false,
            adblock: true,
            blockedCount: 142,
            searchEngine: 'google'
        };

        const searchEngines = {
            google: 'https://www.google.com/search?q=',
            yandex: 'https://yandex.by/search/?text=',
            duckduckgo: 'https://duckduckgo.com/?q='
        };

        // ==================== БАЗОВЫЕ УТИЛИТЫ ====================
        function getActiveTab() {
            return state.tabs.find(t => t.id === state.activeTabId) || state.tabs[0];
        }

        function extractDomain(url) {
            try {
                if (!url) return '';
                if (url.startsWith('terra://')) return url;
                const u = new URL(url.startsWith('http') ? url : 'https://' + url);
                return u.hostname.replace(/^www\./, '');
            } catch (e) {
                return url;
            }
        }

        function showToast(msg) {
            const toast = document.getElementById('toast');
            if (!toast) return;
            toast.textContent = msg;
            toast.classList.remove('opacity-0');
            clearTimeout(window._toastTimer);
            window._toastTimer = setTimeout(() => {
                toast.classList.add('opacity-0');
            }, 2200);
        }

        function triggerLoadingBar() {
            const bar = document.getElementById('loading-bar');
            if (!bar) return;
            bar.classList.remove('loading-active');
            void bar.offsetWidth;
            bar.classList.add('loading-active');
        }

        // ==================== ВСТРОЕННЫЙ ПОИСК TERRA ====================
        async function performInAppSearch(query) {
            triggerLoadingBar();
            const tab = getActiveTab();
            const searchVirtualUrl = `terra://search?q=${encodeURIComponent(query)}`;

            if (tab.history[tab.historyIndex] !== searchVirtualUrl) {
                tab.history = tab.history.slice(0, tab.historyIndex + 1);
                tab.history.push(searchVirtualUrl);
                tab.historyIndex = tab.history.length - 1;
            }

            tab.url = searchVirtualUrl;
            tab.title = query;
            tab.searchQuery = query;

            if (!state.incognito) {
                state.history.unshift({
                    title: `Поиск: ${query}`,
                    url: searchVirtualUrl,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                });
                if (state.history.length > 50) state.history.pop();
            }

            renderBrowserState();
            await executeTerraSearch(query);
        }

        function buildDefaultSearchCards(query) {
            const q = encodeURIComponent(query);
            return [
                {
                    title: `${query} — Открыть в Google Поиске`,
                    domain: 'google.com',
                    desc: 'Перейти к полным результатам поиска Google в новой вкладке.',
                    uri: `https://www.google.com/search?q=${q}`,
                    badge: 'Google'
                },
                {
                    title: `${query} — Найти в Яндексе`,
                    domain: 'yandex.by',
                    desc: 'Поиск сайтов, картинок, адресов и ответов в Яндексе.',
                    uri: `https://yandex.by/search/?text=${q}`,
                    badge: 'Яндекс'
                },
                {
                    title: `${query} — Википедия`,
                    domain: 'ru.wikipedia.org',
                    desc: 'Энциклопедическая справка и статьи по теме запроса.',
                    uri: `https://ru.wikipedia.org/w/index.php?search=${q}`,
                    badge: 'Статья'
                },
                {
                    title: `${query} — Видео на YouTube`,
                    domain: 'youtube.com',
                    desc: 'Смотреть видео, обзоры и ролики по вашему запросу.',
                    uri: `https://www.youtube.com/results?search_query=${q}`,
                    badge: 'Видео'
                }
            ];
        }

        async function executeTerraSearch(query) {
            const aiStatusEl = document.getElementById('search-ai-status');
            const aiTextEl = document.getElementById('search-ai-text');
            const linksContainer = document.getElementById('search-links-container');

            document.getElementById('search-query-display').textContent = query;
            document.getElementById('search-engine-badge').textContent = state.searchEngine.toUpperCase();

            // Мгновенно показываем рабочие карточки поиска
            const defaultCards = buildDefaultSearchCards(query);
            linksContainer.innerHTML = defaultCards.map(card => `
                <a href="${card.uri}" target="_blank" rel="noopener noreferrer" class="block bg-terra-surface hover:bg-terra-surfaceHover p-4 rounded-2xl border border-white/10 transition space-y-1.5">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-[11px] text-terra-muted truncate">${card.domain}</span>
                        <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-white">${card.badge} ↗</span>
                    </div>
                    <div class="text-sm font-semibold text-white">${card.title}</div>
                    <div class="text-xs text-terra-muted">${card.desc}</div>
                </a>
            `).join('');

            aiStatusEl.textContent = 'Ищем ответ...';
            aiTextEl.textContent = `Анализируем информацию по запросу «${query}»...`;

            try {
                const responseText = await callGeminiWithRetry(
                    `Найди информацию по запросу: "${query}". Дай краткий и полезный ответ на русском языке (2-4 предложения).`,
                    "Ты поисковая система Terra Search. Отвечай кратко, точно и по делу.",
                    true
                );

                if (responseText.text) {
                    aiStatusEl.textContent = 'Готово';
                    aiTextEl.innerHTML = responseText.text.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
                } else {
                    aiStatusEl.textContent = 'Ссылки готовы';
                    aiTextEl.textContent = `Нажмите на любую карточку ниже, чтобы открыть результаты поиска по запросу «${query}».`;
                }

                if (responseText.sources && responseText.sources.length > 0) {
                    const aiLinksHtml = responseText.sources.map(src => `
                        <a href="${src.uri}" target="_blank" rel="noopener noreferrer" class="block bg-[#1F1A19] hover:bg-terra-surfaceHover p-4 rounded-2xl border border-terra-accent/30 transition space-y-1">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-[11px] text-terra-accent truncate">${extractDomain(src.uri)}</span>
                                <span class="text-[10px] text-terra-muted">Источник ↗</span>
                            </div>
                            <div class="text-sm font-semibold text-white line-clamp-2">${src.title}</div>
                        </a>
                    `).join('');
                    linksContainer.innerHTML = aiLinksHtml + linksContainer.innerHTML;
                }
            } catch (e) {
                aiStatusEl.textContent = 'Быстрый переход';
                aiTextEl.textContent = `Выберите поисковую систему или ресурс ниже, чтобы открыть «${query}» на весь экран.`;
            }
        }

        // ==================== НАВИГАЦИЯ И ВВОД URL ====================
        function handleUrlSubmit(e) {
            e.preventDefault();
            const input = document.getElementById('url-input');
            const query = input.value.trim();
            if (!query) return;

            input.blur();

            const isUrl = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i.test(query) && !query.includes(' ');
            if (isUrl) {
                const targetUrl = query.startsWith('http') ? query : 'https://' + query;
                navigateTo(targetUrl, query);
            } else {
                performInAppSearch(query);
            }
        }

        function navigateTo(url, customTitle = null) {
            if (url.startsWith('terra://search?q=')) {
                const q = decodeURIComponent(url.replace('terra://search?q=', ''));
                performInAppSearch(q);
                return;
            }
            triggerLoadingBar();
            const tab = getActiveTab();
            
            if (tab.history[tab.historyIndex] !== url) {
                tab.history = tab.history.slice(0, tab.historyIndex + 1);
                tab.history.push(url);
                tab.historyIndex = tab.history.length - 1;
            }

            tab.url = url;
            tab.title = customTitle || extractDomain(url);

            if (!state.incognito) {
                state.history.unshift({
                    title: tab.title,
                    url: url,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                });
                if (state.history.length > 50) state.history.pop();
            }

            if (state.adblock) {
                state.blockedCount += Math.floor(Math.random() * 4) + 1;
                const statusEl = document.getElementById('adblock-status');
                if (statusEl) statusEl.textContent = `Включен (${state.blockedCount})`;
            }

            renderBrowserState();
        }

        function goHome() {
            const tab = getActiveTab();
            tab.url = '';
            tab.title = 'Новая вкладка';
            tab.history.push('');
            tab.historyIndex = tab.history.length - 1;
            renderBrowserState();
        }

        function goBack() {
            const tab = getActiveTab();
            if (tab.historyIndex > 0) {
                tab.historyIndex--;
                tab.url = tab.history[tab.historyIndex];
                tab.title = tab.url ? extractDomain(tab.url) : 'Новая вкладка';
                renderBrowserState();
            } else if (tab.url) {
                goHome();
            }
        }

        function reloadOrForward() {
            const tab = getActiveTab();
            if (tab.url) {
                triggerLoadingBar();
                const frame = document.getElementById('browser-frame');
                frame.src = tab.url;
                showToast('Страница обновлена');
            } else {
                showToast('Вы на главной странице');
            }
        }

        function reloadPage() {
            reloadOrForward();
        }

        function focusUrlInput() {
            const input = document.getElementById('url-input');
            input.focus();
            input.select();
        }

        function clearUrlInput() {
            const input = document.getElementById('url-input');
            input.value = '';
            input.focus();
            document.getElementById('clear-url-btn').classList.add('hidden');
        }

        // Отслеживание ввода текста для кнопки очистки
        document.getElementById('url-input').addEventListener('input', (e) => {
            const clearBtn = document.getElementById('clear-url-btn');
            if (e.target.value.length > 0) {
                clearBtn.classList.remove('hidden');
            } else {
                clearBtn.classList.add('hidden');
            }
        });

        // ==================== ОТРИСОВКА СОСТОЯНИЯ ====================
        function renderBrowserState() {
            const tab = getActiveTab();
            const homeView = document.getElementById('home-view');
            const webView = document.getElementById('web-view');
            const urlInput = document.getElementById('url-input');
            const lockIcon = document.getElementById('lock-icon');
            const frame = document.getElementById('browser-frame');
            const fallback = document.getElementById('reader-fallback');
            const searchResultsView = document.getElementById('search-results-view');
            const btnBack = document.getElementById('btn-back');

            // Обновляем счетчик вкладок
            document.getElementById('tab-count-badge').textContent = state.tabs.length;
            document.getElementById('modal-tab-count').textContent = state.tabs.length;

            // Кнопка назад
            btnBack.disabled = (tab.historyIndex <= 0 && !tab.url);

            if (!tab.url) {
                // Показываем стартовый экран Terra
                homeView.classList.remove('hidden');
                webView.classList.add('hidden');
                searchResultsView.classList.add('hidden');
                urlInput.value = '';
                lockIcon.classList.add('hidden');
                frame.src = 'about:blank';
            } else if (tab.url.startsWith('terra://search')) {
                // Показываем встроенные результаты поиска Terra
                homeView.classList.add('hidden');
                webView.classList.remove('hidden');
                searchResultsView.classList.remove('hidden');
                fallback.classList.add('hidden');
                urlInput.value = tab.searchQuery || tab.title;
                lockIcon.classList.remove('hidden');
            } else {
                // Показываем веб-страницу
                homeView.classList.add('hidden');
                webView.classList.remove('hidden');
                searchResultsView.classList.add('hidden');
                urlInput.value = extractDomain(tab.url);
                lockIcon.classList.remove('hidden');

                const domain = extractDomain(tab.url);
                document.getElementById('fallback-direct-link').href = tab.url;
                document.getElementById('fallback-title').textContent = domain;
                document.getElementById('fallback-url-display').textContent = tab.url;

                // Сайты, которые строго запрещают iframe (X-Frame-Options)
                const blockedDomains = [
                    'google.com', 'youtube.com', 'github.com', 'yandex.by', 'yandex.ru',
                    'terrapizza.by', 'wikipedia.org', 'habr.com', 'vk.com', 't.me', 'instagram.com'
                ];
                const isKnownBlocked = blockedDomains.some(d => domain.includes(d));

                if (isKnownBlocked) {
                    frame.src = 'about:blank';
                    fallback.classList.remove('hidden');
                } else {
                    fallback.classList.add('hidden');
                    frame.src = tab.url;
                }
            }

            renderQuickPills();
            renderBookmarks();
            renderHistory();
            renderTabs();
            lucide.createIcons();
        }

        // ==================== БЫСТРЫЕ ПИЛЮЛИ И ЗАКЛАДКИ ====================
        function renderQuickPills() {
            const container = document.getElementById('quick-pills');
            container.innerHTML = state.bookmarks.map(b => `
                <button onclick="navigateTo('${b.url}', '${b.title}')" class="shrink-0 bg-terra-surface hover:bg-terra-surfaceHover active:scale-95 transition pl-2 pr-4 py-2 rounded-full flex items-center gap-2.5 border border-white/5">
                    <div class="w-8 h-8 rounded-full ${b.color || 'bg-terra-accent'} flex items-center justify-center text-white">
                        <i data-lucide="${b.icon || 'globe'}" class="w-4 h-4"></i>
                    </div>
                    <span class="text-xs font-medium text-white">${b.title}</span>
                </button>
            `).join('');
        }

        function renderBookmarks() {
            const list = document.getElementById('bookmarks-list');
            list.innerHTML = state.bookmarks.map((b, idx) => `
                <div class="flex items-center justify-between p-3 rounded-2xl bg-terra-surface/80 hover:bg-terra-surface transition">
                    <div onclick="navigateTo('${b.url}', '${b.title}'); closeAllModals();" class="flex items-center gap-3 cursor-pointer flex-1 min-w-0">
                        <div class="w-10 h-10 rounded-xl ${b.color || 'bg-terra-accent'} flex items-center justify-center text-white shrink-0">
                            <i data-lucide="${b.icon || 'globe'}" class="w-5 h-5"></i>
                        </div>
                        <div class="truncate">
                            <div class="text-sm font-semibold text-white truncate">${b.title}</div>
                            <div class="text-xs text-terra-muted truncate">${b.url}</div>
                        </div>
                    </div>
                    <button onclick="removeBookmark(${idx})" class="p-2 text-terra-muted hover:text-terra-accent transition">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </div>
            `).join('');
        }

        function addCurrentToBookmarks() {
            const tab = getActiveTab();
            if (!tab.url) {
                showToast('Откройте сайт, чтобы добавить в закладки');
                return;
            }
            if (state.bookmarks.some(b => b.url === tab.url)) {
                showToast('Уже в избранном');
                return;
            }
            state.bookmarks.unshift({
                title: tab.title,
                url: tab.url,
                icon: 'star',
                color: 'bg-terra-accent'
            });
            renderQuickPills();
            renderBookmarks();
            lucide.createIcons();
            showToast('Добавлено в избранное');
        }

        function toggleBookmarkCurrent() {
            const tab = getActiveTab();
            if (tab.url) {
                addCurrentToBookmarks();
            } else {
                toggleModal('ai-modal');
            }
        }

        function removeBookmark(index) {
            state.bookmarks.splice(index, 1);
            renderQuickPills();
            renderBookmarks();
            lucide.createIcons();
            showToast('Закладка удалена');
        }

        // ==================== МЕНЕДЖЕР ВКЛАДОК ====================
        function renderTabs() {
            const grid = document.getElementById('tabs-grid');
            grid.innerHTML = state.tabs.map(t => {
                const isActive = t.id === state.activeTabId;
                return `
                    <div onclick="switchTab(${t.id})" class="relative rounded-2xl p-3.5 h-32 flex flex-col justify-between cursor-pointer transition border ${isActive ? 'bg-terra-surface border-terra-accent shadow-lg shadow-terra-accent/10' : 'bg-[#1C1C1E]/60 border-white/5 hover:bg-terra-surface'}">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-xs font-semibold truncate text-white">${t.title}</span>
                            <button onclick="event.stopPropagation(); closeTab(${t.id})" class="w-6 h-6 rounded-full bg-black/40 hover:bg-terra-accent flex items-center justify-center text-white shrink-0 transition">
                                <i data-lucide="x" class="w-3.5 h-3.5"></i>
                            </button>
                        </div>
                        <div class="flex flex-col items-center justify-center my-auto opacity-70">
                            <span class="font-script text-2xl text-white">${t.url ? extractDomain(t.url)[0].toUpperCase() : 'Terra'}</span>
                        </div>
                        <div class="text-[10px] text-terra-muted truncate">
                            ${t.url || 'Стартовая страница'}
                        </div>
                    </div>
                `;
            }).join('');
        }

        function createNewTab() {
            const newId = Date.now();
            state.tabs.push({
                id: newId,
                title: 'Новая вкладка',
                url: '',
                history: [''],
                historyIndex: 0
            });
            state.activeTabId = newId;
            closeAllModals();
            renderBrowserState();
        }

        function switchTab(id) {
            state.activeTabId = id;
            closeAllModals();
            renderBrowserState();
        }

        function closeTab(id) {
            if (state.tabs.length === 1) {
                goHome();
                closeAllModals();
                return;
            }
            const idx = state.tabs.findIndex(t => t.id === id);
            state.tabs = state.tabs.filter(t => t.id !== id);
            if (state.activeTabId === id) {
                state.activeTabId = state.tabs[Math.max(0, idx - 1)].id;
            }
            renderBrowserState();
        }

        function closeAllTabs() {
            state.tabs = [{ id: Date.now(), title: 'Новая вкладка', url: '', history: [''], historyIndex: 0 }];
            state.activeTabId = state.tabs[0].id;
            closeAllModals();
            renderBrowserState();
            showToast('Все вкладки закрыты');
        }

        // ==================== ИСТОРИЯ ====================
        function renderHistory() {
            const list = document.getElementById('history-list');
            if (state.history.length === 0) {
                list.innerHTML = `<div class="text-center py-8 text-xs text-terra-muted">История посещений пуста</div>`;
                return;
            }
            list.innerHTML = state.history.map(item => `
                <div onclick="navigateTo('${item.url}', '${item.title}'); closeAllModals();" class="flex items-center justify-between p-3 rounded-2xl bg-terra-surface/60 hover:bg-terra-surface cursor-pointer transition">
                    <div class="min-w-0 pr-3">
                        <div class="text-sm font-medium text-white truncate">${item.title}</div>
                        <div class="text-xs text-terra-muted truncate">${item.url}</div>
                    </div>
                    <span class="text-[11px] text-terra-muted shrink-0">${item.time}</span>
                </div>
            `).join('');
        }

        function clearHistory() {
            state.history = [];
            renderHistory();
            showToast('История очищена');
        }

        // ==================== TERRA AI АССИСТЕНТ (С ИСПОЛЬЗОВАНИЕМ GEMINI API) ====================
        async function callGeminiWithRetry(userQuery, systemPrompt, useSearch = false) {
            const apiKey = "";
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
            
            const payload = {
                contents: [{ parts: [{ text: userQuery }] }],
                systemInstruction: {
                    parts: [{ text: systemPrompt }]
                }
            };

            if (useSearch) {
                payload.tools = [{ "google_search": {} }];
            }

            const delays = [1000, 2000, 4000];
            for (let attempt = 0; attempt <= delays.length; attempt++) {
                try {
                    const response = await fetch(apiUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (!response.ok) throw new Error(`HTTP ${response.status}`);
                    const data = await response.json();
                    const candidate = data?.candidates?.[0];
                    const text = candidate?.content?.parts?.[0]?.text || "";
                    
                    let sources = [];
                    const attributions = candidate?.groundingMetadata?.groundingAttributions;
                    if (attributions) {
                        sources = attributions
                            .map(a => ({ uri: a.web?.uri, title: a.web?.title }))
                            .filter(s => s.uri && s.title);
                    }

                    return { text, sources };
                } catch (err) {
                    if (attempt === delays.length) throw err;
                    await new Promise(res => setTimeout(res, delays[attempt]));
                }
            }
        }

        async function handleAiSubmit(e) {
            if (e) e.preventDefault();
            const input = document.getElementById('ai-input');
            if (!input) return;
            const prompt = input.value.trim();
            if (!prompt) return;

            input.value = '';
            appendAiMessage(prompt, 'user');
            const loadingId = appendAiMessage('Terra AI печатает...', 'ai', true);

            try {
                const res = await callGeminiWithRetry(
                    prompt,
                    "Ты — встроенный умный ассистент мобильного браузера Terra. Отвечай кратко, дружелюбно, структурированно и на русском языке.",
                    true
                );
                const reply = res.text || "Не удалось сформулировать ответ. Попробуйте перефразировать запрос.";
                updateAiMessage(loadingId, reply);
            } catch (err) {
                updateAiMessage(loadingId, "Связь с сервером ИИ временно недоступна. Вы можете выполнить поиск по запросу в адресной строке браузера Terra.");
            }
        }

        function sendQuickAiPrompt(text) {
            const input = document.getElementById('ai-input');
            if (input) {
                input.value = text;
                handleAiSubmit();
            }
        }

        function askAiAboutUrl() {
            const tab = getActiveTab();
            toggleModal('ai-modal');
            sendQuickAiPrompt(`Расскажи кратко, что это за сайт: ${tab.url}`);
        }

        function openSmartSummary() {
            toggleModal('ai-modal');
            sendQuickAiPrompt('Сделай короткую вдохновляющую сводку дня и интересный факт о технологиях.');
        }

        function appendAiMessage(text, sender, isLoading = false) {
            const container = document.getElementById('ai-chat-messages');
            const id = 'msg-' + Date.now();
            const div = document.createElement('div');
            div.id = id;
            
            if (sender === 'user') {
                div.className = 'bg-terra-accent text-white p-3.5 rounded-2xl rounded-tr-sm text-sm max-w-[85%] ml-auto';
            } else {
                div.className = `bg-terra-surface text-white/90 p-3.5 rounded-2xl rounded-tl-sm text-sm max-w-[85%] ${isLoading ? 'animate-pulse text-terra-muted' : ''}`;
            }
            
            div.innerHTML = text.replace(/\n/g, '<br>');
            container.appendChild(div);
            container.scrollTop = container.scrollHeight;
            return id;
        }

        function updateAiMessage(id, newText) {
            const el = document.getElementById(id);
            if (el) {
                el.classList.remove('animate-pulse', 'text-terra-muted');
                el.innerHTML = newText.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
                const container = document.getElementById('ai-chat-messages');
                container.scrollTop = container.scrollHeight;
            }
        }

        // ==================== НАСТРОЙКИ И УПРАВЛЕНИЕ МОДАЛКАМИ ====================
        function toggleModal(modalId) {
            const modal = document.getElementById(modalId);
            const isHidden = modal.classList.contains('hidden');
            closeAllModals();
            if (isHidden) {
                modal.classList.remove('hidden');
                lucide.createIcons();
            }
        }

        function closeAllModals() {
            const modals = ['tabs-modal', 'bookmarks-modal', 'history-modal', 'ai-modal', 'menu-modal', 'page-options-modal', 'downloads-modal', 'install-guide-modal'];
            modals.forEach(id => {
                const el = document.getElementById(id);
                if (el) el.classList.add('hidden');
            });
        }

        // ==================== ЛОГИКА PWA-ПРИЛОЖЕНИЯ (МАНИФЕСТ, УСТАНОВКА, ЗАГРУЗКИ) ====================
        let deferredInstallPrompt = null;

        // Генерация динамического Web App Manifest и SVG-иконки для установки как приложение
        function initPwaApp() {
            const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="120" fill="#F02D16"/><text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="cursive, sans-serif" font-weight="bold" font-size="190">Terra</text></svg>`;
            const iconUrl = 'data:image/svg+xml;base64,' + btoa(svgIcon);

            const manifest = {
                name: 'Terra Browser',
                short_name: 'Terra',
                description: 'Быстрый и стильный мобильный браузер Terra с ИИ-ассистентом',
                start_url: '.',
                display: 'standalone',
                background_color: '#050505',
                theme_color: '#050505',
                orientation: 'portrait',
                icons: [
                    { src: iconUrl, sizes: '192x192', type: 'image/svg+xml', purpose: 'any maskable' },
                    { src: iconUrl, sizes: '512x512', type: 'image/svg+xml', purpose: 'any maskable' }
                ]
            };

            const manifestBlob = new Blob([JSON.stringify(manifest)], { type: 'application/manifest+json' });
            const manifestLink = document.createElement('link');
            manifestLink.rel = 'manifest';
            manifestLink.href = URL.createObjectURL(manifestBlob);
            document.head.appendChild(manifestLink);

            // Перехват системного события установки PWA
            window.addEventListener('beforeinstallprompt', (e) => {
                e.preventDefault();
                deferredInstallPrompt = e;
                setTimeout(() => {
                    document.getElementById('install-banner').classList.remove('hidden');
                }, 2500);
            });
        }

        async function triggerAppInstall() {
            dismissInstallBanner();
            if (deferredInstallPrompt) {
                closeAllModals();
                deferredInstallPrompt.prompt();
                const { outcome } = await deferredInstallPrompt.userChoice;
                if (outcome === 'accepted') {
                    showToast('Приложение Terra установлено!');
                }
                deferredInstallPrompt = null;
            } else {
                toggleModal('install-guide-modal');
            }
        }

        function downloadStandaloneApp() {
            try {
                const htmlContent = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
                const dataUrl = 'data:text/html;charset=utf-8,' + encodeURIComponent(htmlContent);
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = 'Terra_Browser_App.html';
                a.target = '_blank';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                
                state.downloads.unshift({
                    name: 'Terra_Browser_App.html',
                    size: Math.round(htmlContent.length / 1024) + ' KB',
                    time: 'Только что',
                    type: 'smartphone'
                });
                const dot = document.getElementById('download-dot');
                if (dot) dot.classList.remove('hidden');
                renderDownloads();
                showToast('Запрос на скачивание отправлен! Если не началось — нажмите ••• вверху экрана.');
            } catch (e) {
                showToast('Нажмите ••• в правом верхнем углу экрана -> Открыть в браузере');
            }
        }

        function copyAppSourceCode() {
            try {
                const htmlContent = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
                const textarea = document.createElement('textarea');
                textarea.value = htmlContent;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                showToast('Код Terra.html скопирован в буфер обмена!');
            } catch (e) {
                showToast('Не удалось скопировать код');
            }
        }

        function dismissInstallBanner() {
            document.getElementById('install-banner').classList.add('hidden');
        }

        // Менеджер загрузок внутри приложения
        function renderDownloads() {
            const list = document.getElementById('downloads-list');
            if (!list) return;
            list.innerHTML = state.downloads.map((d, idx) => `
                <div class="flex items-center justify-between p-3 rounded-2xl bg-terra-surface/80 border border-white/5">
                    <div class="flex items-center gap-3 min-w-0">
                        <div class="w-10 h-10 rounded-xl bg-terra-accent/20 text-terra-accent flex items-center justify-center shrink-0">
                            <i data-lucide="${d.type}" class="w-5 h-5"></i>
                        </div>
                        <div class="truncate">
                            <div class="text-sm font-semibold text-white truncate">${d.name}</div>
                            <div class="text-xs text-terra-muted">${d.size} • ${d.time}</div>
                        </div>
                    </div>
                    <button onclick="removeDownload(${idx})" class="p-2 text-terra-muted hover:text-terra-accent transition">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </div>
            `).join('');
            lucide.createIcons();
        }

        function saveCurrentPageOffline() {
            const tab = getActiveTab();
            const fileName = (tab.title || 'Terra_Home').replace(/[^a-zA-Zа-яА-Я0-9_-]/g, '_') + '.html';
            state.downloads.unshift({
                name: fileName,
                size: '420 KB',
                time: 'Только что',
                type: 'file-code'
            });
            document.getElementById('download-dot').classList.remove('hidden');
            renderDownloads();
            showToast('Страница сохранена в загрузки');
        }

        function removeDownload(idx) {
            state.downloads.splice(idx, 1);
            renderDownloads();
            showToast('Файл удален');
        }

        function toggleIncognito() {
            state.incognito = !state.incognito;
            const badge = document.getElementById('incognito-badge');
            const menuStatus = document.getElementById('incognito-menu-status');
            
            if (state.incognito) {
                badge.classList.remove('hidden');
                menuStatus.textContent = 'Активен';
                menuStatus.classList.add('text-terra-accent');
                showToast('Режим Инкогнито включен');
            } else {
                badge.classList.add('hidden');
                menuStatus.textContent = 'Выключен';
                menuStatus.classList.remove('text-terra-accent');
                showToast('Обычный режим');
            }
        }

        function toggleSetting(key) {
            if (key === 'adblock') {
                state.adblock = !state.adblock;
                const status = document.getElementById('adblock-status');
                status.textContent = state.adblock ? `Включен (${state.blockedCount})` : 'Выключен';
                status.className = state.adblock ? 'text-[10px] text-emerald-400' : 'text-[10px] text-terra-muted';
                showToast(state.adblock ? 'Защита от рекламы включена' : 'Защита отключена');
            }
        }

        function setSearchEngine(engine) {
            state.searchEngine = engine;
            document.querySelectorAll('.engine-btn').forEach(btn => {
                if (btn.dataset.engine === engine) {
                    btn.className = 'engine-btn py-2 rounded-xl text-xs font-medium bg-terra-accent text-white transition';
                } else {
                    btn.className = 'engine-btn py-2 rounded-xl text-xs font-medium bg-black/40 text-terra-muted hover:text-white transition';
                }
            });
            showToast(`Поисковик: ${engine.toUpperCase()}`);
        }

        function copyCurrentUrl() {
            const tab = getActiveTab();
            const textToCopy = tab.url || window.location.href;
            const tempInput = document.createElement('input');
            tempInput.value = textToCopy;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            showToast('Ссылка скопирована');
        }

        function shareCurrentPage() {
            copyCurrentUrl();
            closeAllModals();
        }

        function toggleReaderMode() {
            closeAllModals();
            const fallback = document.getElementById('reader-fallback');
            const tab = getActiveTab();
            if (!tab.url) {
                showToast('Откройте страницу для режима чтения');
                return;
            }
            fallback.classList.toggle('hidden');
            showToast('Режим просмотра переключен');
        }

        function openExternalFallback() {
            const tab = getActiveTab();
            if (tab.url) window.open(tab.url, '_blank');
        }

        // Запуск инициализации при загрузке
        function hideSplashScreen() {
            const splash = document.getElementById('splash-screen');
            if (splash) {
                splash.classList.add('opacity-0', 'pointer-events-none');
                setTimeout(() => {
                    if (splash.parentNode) splash.remove();
                }, 450);
            }
        }

        window.addEventListener('DOMContentLoaded', () => {
            try {
                initPwaApp();
                renderBrowserState();
                renderDownloads();
            } catch (err) {
                console.error(err);
            }
            setTimeout(hideSplashScreen, 900);
        });

        // Аварийный таймер снятия заставки на случай медленной сети
        setTimeout(hideSplashScreen, 1800);
    </script>
</body>
</html>
```
