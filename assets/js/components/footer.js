/* Symbology — Footer */

const root = new URL('../../../', import.meta.url);

const items = [
    {
        label: 'Журнал предмета',
        icon: 0xe967,
        url: null
    },
    {
        label: 'Связаться с преподавателем',
        icon: 0xe965,
        url: null
    },
    {
        label: 'Кафедра практической магии',
        layers: [
            'practical-magic-wand.svg',
            'practical-magic-ring.svg'
        ],
        url: 'https://dhog.org/chairs/1'
    },
    {
        label: 'Отправить домашнее задание',
        icon: 0xe960,
        url: null
    },
    {
        label: 'Учебное крыло',
        icon: 0xe905,
        url: 'https://dhog.org/subjects'
    }
];

function initStyles() {
    const href = new URL(
        'assets/css/components/footer.css',
        root
    ).href;

    const connected = [...document.querySelectorAll(
        'link[rel="stylesheet"]'
    )].some(link => link.href === href);

    if (connected) return;

    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = href;

    document.head.appendChild(stylesheet);
}

export function initFooter() {
    initStyles();

    let footer = document.querySelector(
        '[data-footer], .site-footer, body > footer'
    );

    if (!footer) {
        footer = document.createElement('footer');
        document.body.appendChild(footer);
    }

    footer.classList.add('site-footer');
    footer.setAttribute('data-footer', '');

    const nav = document.createElement('nav');
    nav.className = 'footer-nav';
    nav.setAttribute('aria-label', 'Учебная навигация');

    items.forEach(item => {
        const element = document.createElement(
            item.url ? 'a' : 'span'
        );

        element.className = 'footer-link';

        if (item.url) {
            element.href = item.url;
        } else {
            element.setAttribute('aria-disabled', 'true');
        }

        if (item.layers) {
            element.classList.add('footer-chair');
            element.setAttribute('aria-label', item.label);
            element.title = item.label;

            const seal = document.createElement('span');
            seal.className = 'footer-chair__image';
            seal.setAttribute('aria-hidden', 'true');

            item.layers.forEach((file, index) => {
                const image = document.createElement('img');

                image.className = index === 0
                    ? 'footer-chair__wand'
                    : 'footer-chair__ring';

                image.src = new URL(
                    'assets/images/icons/' + file,
                    root
                ).href;

                image.alt = '';

                seal.appendChild(image);
            });

            element.appendChild(seal);

        } else {
            const icon = document.createElement('span');
            icon.className = 'footer-icon';
            icon.setAttribute('aria-hidden', 'true');
            icon.textContent = String.fromCodePoint(item.icon);

            const label = document.createElement('span');
            label.className = 'footer-label';
            label.textContent = item.label;

            element.append(icon, label);
        }

        nav.appendChild(element);
    });

    footer.replaceChildren(nav);
}
