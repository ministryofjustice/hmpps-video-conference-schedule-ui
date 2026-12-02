import { nodeListForEach } from './utils'
import { AppRestoreHash } from './app-restore-hash'
import { AppSaveHash } from './app-save-hash'
import AutoComplete from './autocomplete'
import RefreshButton from './refresh-button'
import { PrintButton, ExportButton } from './print-and-export'
import { ShowHideLinkButton } from './show-hide-link-button'
import MojFilter from './moj-filter'
import { initSchedule } from './timeline-init'

function initAll() {
  var $autoCompleteElements = document.getElementsByName('autocompleteElements')
  nodeListForEach($autoCompleteElements, function ($autoCompleteElement) {
    new AutoComplete($autoCompleteElement)
  })

  var $mojFilters = document.querySelectorAll(`[data-module="moj-filter"]`)
  nodeListForEach($mojFilters, function ($mojFilter) {
    new MojFilter($mojFilter)
  })

  var $refreshButtons = document.querySelectorAll('[class*=hmpps-refresh]')
  nodeListForEach($refreshButtons, function ($refreshButton) {
    new RefreshButton($refreshButton)
  })

  var $printButtons = document.querySelectorAll('[class*=hmpps-print-and-export--print]')
  nodeListForEach($printButtons, function ($printButton) {
    new PrintButton($printButton)
  })

  var $exportButtons = document.querySelectorAll('[class*=hmpps-print-and-export--export]')
  nodeListForEach($exportButtons, function ($exportButton) {
    new ExportButton($exportButton)
  })

  var $showHideLinkButtons = document.querySelectorAll('[class*=hmpps-show-hide-link-button]')
  nodeListForEach($showHideLinkButtons, function ($showHideLinkButton) {
    new ShowHideLinkButton($showHideLinkButton)
  })

  var $appSaveHash = document.querySelectorAll('[data-module="app-save-hash"]')
  nodeListForEach($appSaveHash, function ($appSaveHash) {
    new AppSaveHash($appSaveHash)
  })

  var $appRestoreHash = document.querySelectorAll('[data-module="app-restore-hash"]')
  nodeListForEach($appRestoreHash, function ($appRestoreHash) {
    new AppRestoreHash($appRestoreHash)
  })

  initSchedule()
}

export { initAll }
