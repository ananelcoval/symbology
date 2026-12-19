/* Symbology — Header */

const root = new URL('../../../', import.meta.url);

const items = [
    { label: 'Правила', path: 'rules.html' },
    { label: 'Лекции', path: 'lectures.html' },
    { label: 'Дополнительные материалы', path: 'materials.html' }
];

function initStyles() {
    const href = new URL(
        'assets/css/components/header.css',
        root
    ).href;

    if ([...document.styleSheets].some(sheet => sheet.href === href)) {
        return;
    }

    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = href;

    document.head.appendChild(stylesheet);
}

export function initHeader() {
    initStyles();

    let header = document.querySelector('[data-header], .site-header');

    if (!header) {
        header = document.createElement('header');
        document.body.prepend(header);
    }

    header.className = 'site-header';
    header.setAttribute('data-header', '');

    const currentPath = window.location.pathname;

    const navigation = items.map(item => {
        const url = new URL(item.path, root);

        const active =
            currentPath === url.pathname ||
            (
                item.path === 'lectures.html' &&
                currentPath.startsWith(new URL('courses/', root).pathname)
            );

        return `
            <a href="${url.href}"
               ${active ? 'aria-current="page"' : ''}>
                ${item.label}
            </a>
        `;
    }).join('');

    header.innerHTML = `
        <div class="header-inner">

            <a class="header-emblem"
               href="${root.href}"
               aria-label="Симвология — главная">
                С
            </a>

            <nav class="header-nav"
                 aria-label="Основная навигация">
                ${navigation}
            </nav>

        </div>

        <svg class="header-edge"
             viewBox="0 0 1440 40"
             preserveAspectRatio="none"
             aria-hidden="true">

            <defs>
                <linearGradient id="header-edge-gradient"
                                x1="0" y1="0"
                                x2="0" y2="40"
                                gradientUnits="userSpaceOnUse">

                    <stop offset="0%"
                          stop-color="#30334F"
                          stop-opacity=".65"/>

                    <stop offset="45%"
                          stop-color="#394464"
                          stop-opacity=".3"/>

                    <stop offset="100%"
                          stop-color="#5D6588"
                          stop-opacity="0"/>

                </linearGradient>
            </defs>

            <path fill="url(#header-edge-gradient)"
                  d="
                    M0 0
                    H1440
                    V3

                    H1350
                    C1300 3 1320 23 1290 23
                    C1265 23 1280 3 1235 3

                    H1080
                    C1040 3 1055 15 1030 15
                    C1010 15 1020 3 980 3

                    H785
                    C730 3 755 35 715 35
                    C680 35 700 3 650 3

                    H430
                    C400 3 412 19 385 19
                    C365 19 375 3 340 3

                    H180
                    C130 3 150 27 115 27
                    C85 27 100 3 55 3

                    H0
                    Z
                  "/>

        </svg>
    `;
}
