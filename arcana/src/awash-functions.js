const awash = {
    
    theURL : "https://codap.xyz",   //  a stand-in

    theRoot : "https://codap.concord.org/app#shared=https://cfm-shared.concord.org/",
    theTail : "/file.json",

    spit: function (iText) {
        document.write(iText);
    },

    liveFromCode: function (iDocCode, iWidth = 888) {
        const fullURL = `${this.theRoot}${iDocCode}${this.theTail}`;
        console.log(`code: ${iDocCode} -> ${fullURL}`);

        const container = document.currentScript?.parentElement || document.body;
        const maxWidth = Math.min(iWidth, container.clientWidth || iWidth);

        const iframe = document.createElement('iframe');
        iframe.src = fullURL;
        iframe.width = `${maxWidth}px`;
        iframe.height = '666px';
        iframe.style.maxWidth = '100%';
        iframe.style.display = 'block';
        iframe.setAttribute('frameborder', 'no');
        iframe.setAttribute('scrolling', 'no');
        iframe.setAttribute('allowfullscreen', 'true');
        iframe.setAttribute('webkitallowfullscreen', 'true');
        iframe.setAttribute('mozallowfullscreen', 'true');

        container.appendChild(iframe);
    },

    liveDemoAt: function (theURL, iWidth = 888) {
        const container = document.currentScript?.parentElement || document.body;
        const maxWidth = Math.min(iWidth, container.clientWidth || iWidth);

        const iframe = document.createElement('iframe');
        iframe.src = theURL;
        iframe.width = `${maxWidth}px`;
        iframe.height = '666px';
        iframe.style.maxWidth = '100%';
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