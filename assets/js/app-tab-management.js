/**
 * Listens to hash changes and mirrors them into the value of an input.
 * Can be used on a hidden input to submit the hash with a form.
 */
export function AppSaveHash(input) {
  if (!(input instanceof HTMLInputElement)) {
    return
  }

  window.addEventListener('hashchange', function () {
    input.value = window.location.hash
  })
}

var VALID_TAB_VALUES = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday']

/**
 * Restores the tab after page load to prevent the jump to the element matching the hash.
 */
export function AppRestoreTab(element) {
  // Remove the hash search param to prevent an odd URL with the hash search
  // param and the hash. The hash search param isn't needed after rendering.

  var url = new URL(window.location.href)
  url.searchParams.delete('hash')
  window.history.replaceState(null, '', url)

  // If there is already a hash do not change anything.

  if (window.location.hash) return

  // Get the tab id from the attribute and check validity.

  if (!(element instanceof Element)) return
  var tabId = element.getAttribute('data-tab-id')
  if (!VALID_TAB_VALUES.includes(tabId)) return

  // Setting the hash too soon will cause a jump to the element matching the hash, a timeout seems to help.

  setTimeout(function () {
    // The tabs component toggles the id on the tab anchor based on screen width
    // so this might not be found.

    var tabAnchor = element.querySelector('#tab_' + tabId)

    if (!tabAnchor) {
      // If the tab anchor does not have the id the page is below the tablet
      // breakpoint. The content for all the pages is already displayed so there
      // are no tabs to switch through. But do need to set the hash so the
      // correct tab is shown if the page is resized past the tablet breakpoint.

      var url = new URL(window.location.href)
      url.hash = tabId
      window.history.replaceState(null, '', url)
      return
    }

    // If the tab anchor does have the id then the page is above the tablet
    // breakpoint and only one panel of content is being shown. Can just click
    // the tab and let the tabs component handle the rest.

    tabAnchor.click()
  }, 0)
}
