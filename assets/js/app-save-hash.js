function AppSaveHash(input) {
  if (!(input instanceof HTMLInputElement)) {
    return
  }

  window.addEventListener('hashchange', function () {
    input.value = window.location.hash
  })
}

export { AppSaveHash }
