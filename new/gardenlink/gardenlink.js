function gardenlinkthing() {
    let sites = [
        "https://thecheesespot.xyz/new/gardenlink/example.html"
    ]
    let timer = 25;
    let iframe = document.getElementById('iframe');
    let random = Math.floor(Math.random() * sites.length);
    iframe.src = sites[random];

    setInterval(function() {
        iframe.src = sites[random];
    }, timer * 1000);
}

gardenlinkthing();