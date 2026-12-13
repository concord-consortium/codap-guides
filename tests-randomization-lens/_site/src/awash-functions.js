const awash = {
    
    theURL : "https://codap.xyz",   //  a stand-in

    theRoot : "https://codap.concord.org/app#shared=https://cfm-shared.concord.org/",
    theTail : "/file.json",

    //  When an embedded CODAP finishes loading, it can grab the keyboard focus,
    //  which makes the browser scroll the page down to it. Until the reader
    //  scrolls, clicks, or types, put the page back where it was.
    //  Called by liveFromCode and liveDemoAt; it only sets itself up once.
    holdScrollPosition: function () {
        if (this.holdingScroll) return;
        this.holdingScroll = true;
        if (location.hash) return;      //  the reader followed a link to a section: leave it
        const nav = performance.getEntriesByType('navigation')[0];
        if (nav && nav.type !== 'navigate') return;     //  Back button or reload: the browser restores the spot

        const heldY = window.scrollY;
        let readerActed = false;
        const onScroll = () => {
            if (!readerActed && window.scrollY !== heldY) window.scrollTo(0, heldY);
        };
        const release = () => {
            readerActed = true;
            window.removeEventListener('scroll', onScroll);
        };
        ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(type =>
            window.addEventListener(type, release, {once: true, passive: true, capture: true}));
        window.addEventListener('scroll', onScroll, {passive: true});
        setTimeout(release, 30000);     //  stop guarding after 30 seconds regardless
    },

    spit: function (iText) {
        document.write(iText);
    },

    liveFromCode: function (iDocCode, iWidth = 888) {
        const fullURL = `${this.theRoot}${iDocCode}${this.theTail}`;
        console.log(`code: ${iDocCode} -> ${fullURL}`);

        this.holdScrollPosition();
        const container = document.currentScript?.parentElement || document.body;

        const iframe = document.createElement('iframe');
        iframe.src = fullURL;
        iframe.allow = "clipboard-read; clipboard-write";
        iframe.width = `${iWidth}px`;
        iframe.height = '666px';
        iframe.style.display = 'block';
        iframe.setAttribute('frameborder', 'no');
        iframe.setAttribute('scrolling', 'no');
        iframe.setAttribute('allowfullscreen', 'true');
        iframe.setAttribute('webkitallowfullscreen', 'true');
        iframe.setAttribute('mozallowfullscreen', 'true');

        container.appendChild(iframe);
    },

    liveDemoAt: function (theURL, iWidth = 888) {
        this.holdScrollPosition();
        const container = document.currentScript?.parentElement || document.body;

        const iframe = document.createElement('iframe');
        iframe.src = theURL;
        iframe.allow = "clipboard-read; clipboard-write";
        iframe.width = `${iWidth}px`;
        iframe.height = '666px';
        iframe.style.display = 'block';
        iframe.setAttribute('frameborder', 'no');
        iframe.setAttribute('scrolling', 'no');
        iframe.setAttribute('allowfullscreen', 'true');
        iframe.setAttribute('webkitallowfullscreen', 'true');
        iframe.setAttribute('mozallowfullscreen', 'true');

        container.appendChild(iframe);
    },

    codapInNewTab: function (theURL, theText) {

        const out = `
        <a href='${theURL}' target='_blank'>
        <img src = "art/codap-logo-48.png" width='24'>&emsp;${theText}</a>
        `
        document.write(out);
    },


}