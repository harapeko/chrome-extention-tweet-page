const DEFAULT_OPTIONS = {
  prefixText: '',
  prefixAvailable: false,
}

function getElements() {
  return {
    prefixText: document.getElementById('prefix_text'),
    prefixAvailable: document.getElementById('prefix_available'),
    saveButton: document.getElementById('save'),
    status: document.getElementById('status'),
  }
}

function saveOptions() {
  const elements = getElements()

  chrome.storage.sync.set({
    prefixText: elements.prefixText.value,
    prefixAvailable: elements.prefixAvailable.checked,
  }, function() {
    showStatus(elements.status, 'Options saved.')
  })
}

function restoreOptions() {
  const elements = getElements()

  chrome.storage.sync.get(DEFAULT_OPTIONS, function(items) {
    elements.prefixText.value = items.prefixText
    elements.prefixAvailable.checked = items.prefixAvailable
  })
}

function showStatus(element, message) {
  element.textContent = message

  setTimeout(function() {
    element.textContent = ''
  }, 750)
}

document.addEventListener('DOMContentLoaded', restoreOptions)
getElements().saveButton.addEventListener('click', saveOptions)
