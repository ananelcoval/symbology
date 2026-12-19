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

    if (document.querySelector(`link[href="${href}"]`)) return;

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
                          stop-color="#394464"
                          stop-opacity="1"/>

                    <stop offset="45%"
                          stop-color="#394464"
                          stop-opacity=".78"/>

                    <stop offset="75%"
                          stop-color="#5D6588"
                          stop-opacity=".25"/>

                    <stop offset="100%"
                          stop-color="#5D6588"
                          stop-opacity="0"/>

                </linearGradient>
            </defs>

            <path fill="url(#header-edge-gradient)"
                  d="
                    M0 0
                    H1440
                    V8
                    C1395 5 1380 22 1320 18
                    S1230 7 1170 12
                    S1100 34 1035 25
                    S970 8 900 11
                    S820 17 760 13
                    S680 34 610 27
                    S545 10 480 12
                    S395 18 335 11
                    S270 32 205 24
                    S135 8 80 13
                    S25 22 0 12
                    Z
                  "/>

        </svg>
    `;
}
