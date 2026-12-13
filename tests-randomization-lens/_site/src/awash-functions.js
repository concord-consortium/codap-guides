const awash = {
    
    theURL : "https://codap.xyz",   //  a stand-in

    theRoot : "https://codap.concord.org/app#shared=https://cfm-shared.concord.org/",
    theTail : "/file.json",

    spit: function (iText) {
        document.write(iText);
    },

    liveFromCode: function (iDocCode, iWidth = 888) {
        const fullURL =    `${this.theRoot}${iDocCode}${this.theTail}`;
        console.log(`code: ${iDocCode} -> ${fullURL}`);

        const out = `
        <iframe src= "${fullURL}"
            width='${iWidth}px' height='666px' 
            frameborder='no' scrolling='no' allowfullscreen='true'
            webkitallowfullscreen='true' mozallowfullscreen='true'>
        </iframe>
        `
        document.write(out);
    },

    liveDemoAt: function (theURL) {
        const out = `
        <iframe src=${theURL}
            width='888px' height='666px' 
            frameborder='no' scrolling='no' allowfullscreen='true'
            webkitallowfullscreen='true' mozallowfullscreen='true'>
        </iframe>
        `
        document.write(out);
    },

    codapInNewTab: function (theURL, theText) {

        const out = `
        <a href='${theURL}' target='_blank'>
        <img src = "art/codap-logo-48.png" width='24'>&emsp;${theText}</a>
        `
        document.write(out);
    },


}