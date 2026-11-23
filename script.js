document.addEventListener("DOMContentLoaded", () => {
    const linkElement = document.getElementById("sub-link");
    const qrCanvas = document.getElementById("qr-code");

    if (linkElement && qrCanvas) {
        new QRious({
            element: qrCanvas,
            value: linkElement.href,
            size: 320,
            level: 'M',
            background: '#ffffff',
            foreground: '#000000'
        });
    }
});
