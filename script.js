async function getHadithCollection() {
    const res = await fetch('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions.json')
    const data = await res.json();
    const narrators = Object.keys(data)
    return selectNarrator(narrators, data)
}



async function selectNarrator(narrators, data) {
    const index = Math.floor(Math.random() * 10)
    const key = narrators[index];
    const narratorLink = data[key]
    const bookName = narratorLink.name;
    let hadithLinkEng;
    if (narratorLink.collection[3].name.includes('eng')){
        hadithLinkEng = narratorLink.collection[3].link
    }else{
        hadithLinkEng = narratorLink.collection[2].link
    }

    return hadithFetchEnglish(hadithLinkEng, bookName)
}

async function hadithFetchEnglish(link, book) {
    const res = await fetch(`${link}`)
    const data = await res.json();
    const hadithNumber = Math.floor(Math.random() * data.hadiths.length);

    if (data.hadiths[hadithNumber] === undefined || data.hadiths[hadithNumber].text === null){
        const h2 = document.getElementById('hadith-text')
        h2.innerHTML = "Hadith failed to load..."
        return
    }else{
        const hadithTextEnglish = data.hadiths[hadithNumber].text;
        const finalData = {
            "hadith": hadithTextEnglish,
            "bookName": book
        }
        return finalData
    }
}
const wait = () => new Promise(resolve => setTimeout(resolve, 500))

async function render() {
    const h2 = document.getElementById('hadith-text')   
    const h3 = document.getElementById('hadith-narrator')  
    showSpinner() 
    await wait()
    const finalData  = await getHadithCollection()
    hideSpinner()
    h2.innerHTML = `${finalData.hadith}`
    h3.innerHTML = `${finalData.bookName}`
}

function showSpinner () {
    document.getElementById('spinner').classList.add('show')
}
function hideSpinner () {
    document.getElementById('spinner').classList.remove('show')
}
const btn = document.getElementById('generate')

btn.addEventListener('click', render)