let extensionStatus = {
  running: false,
  selectedMode: null, // screenFilter || darkMode
  selectedFilter: null, // shade || blueLight || color
  selectedColor: null, 
  shadeIntensity: 0, // 0-100
  blueLightIntensity: 0, // 0-100
  colorIntensity: 0, // 0-100
  DMcontrast: 0, // 0-100
  DMbrightness: 0, // 0-100
  DMgrayscale: 0, // 0-100
  rating: null, // null || 1-5
}

let colorFilterColors = [
  "#FF6A6A",
  "#FEB669",
  "#EB7FED",
  "#56F8BF",
  "#E7F589",
  "#9DE6FD",
  "#53A9FF",
]








const shadeFilterColor = '#141418';
const blueLightFilterColor = '#FF9E2D';
const urlStorePage = 'https://google.com';
const urlFeedback = 'https://ya.ru';

let shadeIntensity = 0;
let blueLightIntensity = 0;
let colorIntensity = 0;






const urlWelcomePage = 'https://www.google.com/';

let currentTabId = null;

chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
      chrome.tabs.create( { url: urlWelcomePage } );
      chrome.storage.local.set({ isEnabled: true });
      initializeOnAllTabs();
    }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "APPLY_COLOR_FILTER") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs[0]?.id) return;
  
      // Проверяем, что это не системная страница
      const url = tabs[0].url;
      if (url.startsWith('chrome://') || url.startsWith('about:')) {
        console.log('Нельзя применить фильтр на системной странице');
        return;
      }
  
      // Отправляем сообщение
      chrome.tabs.sendMessage(tabs[0].id, {
        type: 'APPLY_COLOR_OVERLAY'
      }, (response) => {
        if (chrome.runtime.lastError) {
          console.error('Ошибка отправки:', chrome.runtime.lastError);
        } else {
          console.log('Фильтр применён:', response);
        }
      });
    });
    sendResponse({ status: 'success', message: 'Filter applied' });
  }
  
  // Возвращаем true для асинхронного ответа
  return true;
});
