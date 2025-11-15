addEventListener('beforeunload', event => {
  if (location.pathname == '/community/tips/write')
    event.preventDefault()
})
