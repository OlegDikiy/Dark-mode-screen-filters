console.log('contentScript.js загружен и готов к работе');

// Глобальная переменная для хранения overlay
let colorOverlay = null;

// Обработчик сообщений
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'APPLY_COLOR_OVERLAY') {
    applyColorOverlay();
    sendResponse({ status: 'success' });
    return true; // Для асинхронного ответа
  }
});

// Создаём или обновляем цветной оверлей
function applyColorOverlay() {
  if (colorOverlay && document.body.contains(colorOverlay)) {
    updateOverlay();
    console.log('Оверлей обновлён');
    return;
  }
  
  // Создаём новый div
  colorOverlay = document.createElement('div');
  colorOverlay.className = 'color-filter-overlay';
  
  // Применяем стили
  updateOverlay();
  
  // Добавляем на страницу
  document.body.appendChild(colorOverlay);
  console.log('Создан новый оверлей');
}

// Обновление стилей overlay
function updateOverlay() {
  chrome.storage.local.get(['currentTab', 'colorFilterRgba'], function(data) {
    const color = data.colorFilterRgba || 'rgba(20, 20, 24, 0.5)';

    // Если overlay уже существует - обновляем его
    try {
      Object.assign(colorOverlay.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100vw',
        height: '100vh',
        backgroundColor: color,
        pointerEvents: 'none',
        mixBlendMode: 'multiply',
        zIndex: '2147483647',
        transition: 'background-color 0.3s ease'
    });
    } catch (error) {
      console.error('Ошибка при обновлении overlay:', error);
    }
    
  });
}

// Удаление overlay (если нужно)
function removeColorOverlay() {
  if (colorOverlay && document.body.contains(colorOverlay)) {
    colorOverlay.remove();
    colorOverlay = null;
  }
}