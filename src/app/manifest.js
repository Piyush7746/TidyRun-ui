// Web app manifest: name, colours and icon when TidyRun is added to a home screen.
export default function manifest() {
    return {
        name: 'TidyRun — Home & auto care',
        short_name: 'TidyRun',
        description: "Deep cleaning, car detailing and dump runs in St. John's, NL.",
        start_url: '/',
        display: 'standalone',
        background_color: '#f5f6f7',
        theme_color: '#0E63B2',
        icons: [
            { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
        ],
    };
}
