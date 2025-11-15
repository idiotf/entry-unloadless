declare var next: any

addEventListener('beforeunload', event => {
  if (location.pathname == '/community/tips/write')
    event.preventDefault()
})

next.router.push = (push => (url: string, param1: any, param2: any) => {
  if (location.pathname == '/community/tips/write')
    location.assign(url)
  else
    push(url, param1, param2)
})(next.router.push.bind(next.router))
