document.addEventListener('keydown', listenerToggle);

let listTargets = [];

async function loadListTargets() {
    const result = await chrome.storage.local.get({listTargets: []});
    listTargets = result.listTargets ?? [];
    applyBlur();
}

loadListTargets();

const observer = new MutationObserver(applyBlur);

observer.observe(document.body, {
    childList: true,
    subtree: true
})

chrome.storage.onChanged.addListener((changes, areaName) => {
    if(areaName === 'local' && changes.listTargets) {
        listTargets = changes.listTargets.newValue ?? [];
        applyBlur();
    }
});

function applyBlur() {
    const normalizedTargets = listTargets.map((name) => name.toLowerCase());
    const paneSide = document.querySelector('#pane-side');

    if(paneSide) {
        const cellFrameContainers = paneSide.querySelectorAll('[data-testid="cell-frame-container"]');

        for (const cellFrameContainer of cellFrameContainers) {
            const chat = cellFrameContainer.querySelector('span[title]');
            if(chat) {
                cellFrameContainer.classList.toggle('wa-blur-on', normalizedTargets.includes(chat.title.toLowerCase()));
            }
        }
    }

    const main = document.querySelector('#main');
    if(main) {
        const chatTitle = main.querySelector('span[data-testid="conversation-info-header-chat-title"]');

        if(chatTitle) {
            if(normalizedTargets.includes(chatTitle.textContent.trim().toLowerCase())) {
                main.classList.add('wa-blur-on');
            } else {
                main.classList.remove('wa-blur-on');
            }
        }
    }
}

function listenerToggle(e) {
    if(e.altKey && e.shiftKey && e.key.toLowerCase() === 'b') {
        document.documentElement.classList.toggle('wa-blur-on');
    }
}