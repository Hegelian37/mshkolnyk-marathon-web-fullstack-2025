function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}
    
function setCookie(name, value, days) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${value}; expires=${expires}; path=/`;
}
    
function updatePageLoadCount() {
    const now = Date.now();
    const oneMinuteAgo = now - 60 * 1000;
    let loads = [];
    
    const raw = getCookie("pageLoads");
    if (raw) {
        try {
            loads = JSON.parse(raw);
        } catch (e) {
            loads = [];
        }
    }
    
    // Filter out timestamps older than 1 minute
    loads = loads.filter(ts => ts > oneMinuteAgo);
    
    setCookie("pageLoads", JSON.stringify(loads), 1);
    
    document.getElementById("count").textContent = `This page was loaded ${loads.length} time${loads.length !== 1 ? 's' : ''} in last minute`;
}
      
function addPageLoad() {
    const now = Date.now();
    let loads = [];
    
    const raw = getCookie("pageLoads");
    if (raw) {
        try {
            loads = JSON.parse(raw);
        } catch (e) {
            loads = [];
        }
    }
    
    loads.push(now);
      
    setCookie("pageLoads", JSON.stringify(loads), 1);
}
      
// Run count updater every second
setInterval(updatePageLoadCount, 1000);
      
window.addEventListener('load', function() {
    addPageLoad();
    updatePageLoadCount();
});
    