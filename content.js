(function () {
  const replacements = [
    { from: /\bMicrosoft\b/gi, to: "MacroSlop™" },
    { from: /\bEdge\b/gi, to: "LagNavigator" },
    { from: /\bBing\b/gi, to: "Bling" },
    { from: /\bAzure\b/gi, to: "RainCloud™" },
    { from: /\bCoPilot\b/gi, to: "Weird Annoying Thing" },
    { from: /\bAi\b/gi, to: "clanker slop" },
    { from: /\bWindows\b/gi, to: "Bloatware" }
  ];
  
  const newLogoUrl = chrome.runtime.getURL("icons/macrosloplogo.png");
  const BloatwareURL = chrome.runtime.getURL("icons/bloatwarelogo.png");
  
  function replaceTitle() {
    let title = document.title;
    replacements.forEach(({ from, to }) => {
      title = title.replace(from, to);
    });
    document.title = title;
  }
  
  function replaceImages() {
    const msImages = document.querySelectorAll('img[src="https://uhf.microsoft.com/images/microsoft/RE1Mu3b.png"]');
    msImages.forEach(img => {
      img.src = newLogoUrl;
    });
    
    const winImages = document.querySelectorAll('img[src="https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/Heading-Block-Logo-Windows-11-Blue-1?resMode=sharp2&op_usm=1.5,0.65,15,0&qlt=85"]');
    winImages.forEach(img => {
      img.src = BloatwareURL;
    });
  }
  
  function replaceInTextNode(node) {
    let text = node.nodeValue;
    replacements.forEach(({ from, to }) => {
      text = text.replace(from, to);
    });
    node.nodeValue = text;
  }
  
  function replaceText(root = document.body) {
    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );
    let node;
    while ((node = walker.nextNode())) {
      replaceInTextNode(node);
    }
  }
  
  replaceText();
  replaceImages();
  replaceTitle();
  
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          replaceInTextNode(node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          replaceText(node);
          replaceImages();
        }
      });
    });
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
  
  const titleObserver = new MutationObserver(() => {
    replaceTitle();
  });
  
  const titleElement = document.querySelector('title');
  if (titleElement) {
    titleObserver.observe(titleElement, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }
  
  setTimeout(() => {
    replaceText();
    replaceImages();
    replaceTitle();
  }, 1000);
  setTimeout(() => {
    replaceText();
    replaceImages();
    replaceTitle();
  }, 3000);
})();