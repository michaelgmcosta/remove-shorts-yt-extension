function removeShorts() {
    console.log("Rodando removeShorts...");

	let shortsButtons = document.getElementsByClassName('yt-simple-endpoint style-scope ytd-guide-entry-renderer');
    for (let i = shortsButtons.length - 1; i >= 0; i--) {
		if (shortsButtons[i].title === 'Shorts') {
			shortsButtons[i].remove();
			break;
		}
    }
	
    let shortsSections = document.getElementsByTagName('ytd-rich-section-renderer');
    for (let i = shortsSections.length - 1; i >= 0; i--) {
        shortsSections[i].remove();
    }

    let shortsReels = document.getElementsByTagName('ytd-reel-shelf-renderer');
    for (let i = shortsReels.length - 1; i >= 0; i--) {
        shortsReels[i].remove();
    }
	
	let shortsGrids = document.getElementsByTagName('grid-shelf-view-model');
    for (let i = shortsGrids.length - 1; i >= 0; i--) {
        shortsGrids[i].remove();
    }
}


// executa assim que a página carregar
removeShorts();

// observa mudanças no DOM, porque o YouTube carrega conteúdo dinamicamente
const observer = new MutationObserver(removeShorts);
observer.observe(document.body, { childList: true, subtree: true });
