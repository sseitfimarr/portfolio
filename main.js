const ASSETS_DRIVE_API_URL = 'https://script.google.com/macros/s/AKfycbwyQnguqPabAVG9PwTVkzSf9AgZZMrNkBO20x3bnDDzxAwtheXLLR04d1x_tbPEQtno/exec';

const photoProfile = document.querySelector('.photo-profile');
const note = document.querySelector('.note');
const newDesign = document.querySelector('.new-design');
const feedDesign = document.getElementById('feed-design');
const posterDesign = document.getElementById('poster-design');

function showData(files) {
    console.log('Success:', files);

    const profileFiles = files
        .filter(file => file.folder && file.folder.includes('photo-profile')
            && file.tipe && file.tipe.includes('image')
            && file.nama && file.nama.includes('active'));

    if (profileFiles.length > 0) {
        const active = profileFiles[0];
        photoProfile.style.backgroundImage = `url("https://drive.google.com/thumbnail?id=${active.id}&sz=w800")`;
    };

    newDesign.innerHTML = '';
    feedDesign.innerHTML = '';
    posterDesign.innerHTML = '';

    const txtFile = files
    .filter(file => file.folder && file.folder.includes('note')
    && file.tipe && file.tipe.includes('text'))
    .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))[0];

    if (txtFile && txtFile.isi) {
        const splitTxt = txtFile.isi.toLowerCase().trim().split(/\s+/);
        note.innerHTML = '';

        note.innerHTML = splitTxt
        .map(text => `<span>${text}</span>`).join(' ');
    };

    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;

    const newFileDesign = files
        .filter(file => (now - file.timestamp) <= oneDay)
        .sort((a, b) => b.timestamp - a.timestamp).slice(0, 1);

    if (newFileDesign.length <= 1) {
        newDesign.innerHTML = '<img src="assets/images/error-landscape.png">'
    } else {
        newFileDesign.forEach(file => {
            newDesign.innerHTML += `
                <img src="${file.url}" alt="${file.nama}"  referrerpolicy="no-referrer">
            `;
        });
    };

    const feedFiles = files
        .filter(file => file.folder && file.folder.includes('feed-design'))
        .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

    const coverFeeds = files
        .filter(file =>
            file.folder && file.folder.includes('feed-design') &&
            file.tipe && file.tipe.includes('image') &&
            file.nama && file.nama.toLowerCase().startsWith('cover')
        )
        .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

    if (feedFiles.length === 0) {
        feedDesign.innerHTML = `
            <img src="assets/images/error-potrait.png" alt="Kosong">
            <img src="assets/images/error-potrait.png" alt="Kosong">
        `;
    } else {
        feedDesign.innerHTML += coverFeeds.map(cover => {
            const image = feedFiles.filter(file => file.subFolder === cover.subFolder).length;

            return `
            <img src="https://drive.google.com/thumbnail?id=${cover.id}&sz=w1600" alt="${cover.subFolder}" referrerpolicy="no-referrer">
        `}).join('');
    };

    const posterFiles = files
        .filter(file => file.folder && file.folder.includes('poster-design')
            && file.tipe && file.tipe.includes('image'))
        .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

    if (posterFiles.length === 0) {
        posterDesign.innerHTML = `
            <img src="assets/images/error-potrait.png" alt="Kosong">
            <img src="assets/images/error-potrait.png" alt="Kosong">
        `;
    } else {
        posterFiles.forEach(file => {
            posterDesign.innerHTML += `
            <img src="https://drive.google.com/thumbnail?id=${file.id}&sz=w1600" alt="${file.nama}" referrerpolicy="no-referrer">
            `;
        });
    };
};

function loadDriveAssets() {
    const script = document.createElement('script');
    script.src = `${ASSETS_DRIVE_API_URL}?callback=showData`;
    document.body.appendChild(script);
}

loadDriveAssets();

//----- GSAP ----->

gsap.registerPlugin(SplitText);

const username = document.querySelector('.username');

let usn = SplitText.create(username, { type: "words, chars" });

gsap.from(usn.chars, {
    duration: 1,
    y: 25,
    autoAlpha: 1,
    stagger: 0.05
});

const whatsNew = document.querySelector('.whats-new');

let wnH = SplitText.create(whatsNew.children[0], { type: "words, chars" });

gsap.from(wnH.chars, {
    duration: 1,
    y: 25,
    autoAlpha: 1,
    stagger: 0.05
});

const title = document.querySelector('.title');

let t = SplitText.create(title, { type: "words, chars" });

gsap.from(t.chars, {
    duration: 1,
    y: 25,
    autoAlpha: 1,
    stagger: 0.05
});

const headlines = document.querySelectorAll('.headline');

headlines.forEach((headline) => {
    let hH = SplitText.create(headline.children[0], { type: "words, chars" });
    gsap.from(hH.chars, {
        duration: 1,
        y: 25,
        autoAlpha: 1,
        stagger: 0.05
    });
    headline.children[1].style.transform = 'translateY(0px)';
});

// const noteAni = document.querySelector('.note');

// let msg = SplitText.create(noteAni, { type: "words, chars" });

// gsap.from(msg.chars, {
//     duration: 1,
//     y: 50,
//     autoAlpha: 1,
//     stagger: 0.1
// });

//----- GSAP ----->
