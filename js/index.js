let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

function isValidURL(url) {
    const pattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
    return pattern.test(url);
}

function addBookmark() {
    const name = document.getElementById('bookmarkName').value.trim();
    let url = document.getElementById('bookmarkUrl').value.trim();
    const nameError = document.getElementById('nameError');
    const urlError = document.getElementById('urlError');

    nameError.style.display = 'none';
    urlError.style.display = 'none';

    if (!name) {
        nameError.style.display = 'block';
        return;
    }

    if (!url) {
        urlError.style.display = 'block';
        return;
    }

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
    }

    if (!isValidURL(url)) {
        urlError.style.display = 'block';
        return;
    }

    bookmarks.push({ name, url });
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    document.getElementById('bookmarkName').value = '';
    document.getElementById('bookmarkUrl').value = '';
    displayBookmarks();
}

function deleteBookmark(index) {
    bookmarks.splice(index, 1);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    displayBookmarks();
}

function displayBookmarks() {
    const bookmarkList = document.getElementById('bookmarkList');
    bookmarkList.innerHTML = '';
    bookmarks.forEach((bookmark, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${bookmark.name}</td>
            <td>
                <button class="visit btn btn-success" onclick="window.open('${bookmark.url}', '_blank')">Visit</button>
                <button class="delete btn btn-danger" onclick="deleteBookmark(${index})">Delete</button>
            </td>
        `;
        bookmarkList.appendChild(row);
    });
}

window.onload = displayBookmarks;