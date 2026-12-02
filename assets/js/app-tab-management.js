export function AppSaveHash(input) {
  if (!(input instanceof HTMLInputElement)) {
    return
  }

  window.addEventListener('hashchange', function () {
    input.value = window.location.hash
  })
}

var VALID_HASH_VALUES = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday']

export function AppRestoreHash(element) {
  var url = new URL(window.location.href)
  url.searchParams.delete('hash')
  window.history.replaceState(null, '', url)

  if (window.location.hash) {
    return
  }

  if (!(element instanceof Element)) {
    return
  }

  var hashFromAttribute = element.getAttribute('data-hash')

  if (!VALID_HASH_VALUES.includes(hashFromAttribute)) {
    return
  }

  setTimeout(function () {
    var tab = element.querySelector('#tab_' + hashFromAttribute)

    if (!tab) {
      var url = new URL(window.location.href)
      url.hash = hashFromAttribute
      window.history.replaceState(null, '', url)
      return
    }

    tab.click()
  }, 0)
}
