const nameForm = document.getElementById('name-form');
const nameInput = document.querySelector('.name-input');
const targetList = document.getElementById('target-list');
const targetTemplate = document.getElementById('target-template');
let listTargets = []

async function main() {
    try {
        const result = await chrome.storage.local.get({listTargets: []})
        listTargets = result.listTargets;

    } catch (error) {
        console.log(error)
    } finally {
        renderPopup();

        nameForm.addEventListener('submit', listenerNameForm);
        targetList.addEventListener('click', listenerTargetList);
    }
}

main();

async function listenerNameForm(e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    
    if(!name) {
        return;
    }

    const normalizedTargets = listTargets.map((target) => target.toLowerCase());
    if(normalizedTargets.includes(name.toLowerCase())) {
        return;
    }

    nameInput.value = '';

    listTargets.push(name);
    await chrome.storage.local.set({listTargets});

    renderPopup();
}

async function listenerTargetList(e) {
    const deleteBtn = e.target.closest('.btn-target-delete');

    if(deleteBtn) {
        const targetName = deleteBtn.dataset.target;
        listTargets = listTargets.filter(target => target !== targetName);

        await chrome.storage.local.set({listTargets});

        renderPopup();
    }
}

function renderPopup() {
    targetList.innerHTML = '';

    if (listTargets.length === 0) {
        const emptyText = document.createElement('p');
        emptyText.textContent = 'Belum ada chat yang diblur';
        emptyText.classList.add('empty-text');

        targetList.appendChild(emptyText);

        return;
    }

    listTargets.forEach(target => {
        const targetClone = targetTemplate.content.cloneNode(true);

        const targetName = targetClone.querySelector('.target-name');
        targetName.textContent = target;

        const btnTargetDelete = targetClone.querySelector('.btn-target-delete');
        btnTargetDelete.dataset.target = target;

        targetList.appendChild(targetClone);
    });
}