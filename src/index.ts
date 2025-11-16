let forcePrevent = false
addEventListener('beforeunload', event => {
  if (forcePrevent || location.pathname == '/community/tips/write')
    event.preventDefault()
  forcePrevent = false
})

const isObject = (value: unknown) => !!(value && typeof value == 'object')

if (
  'next' in self && isObject(self.next) &&
  'router' in self.next && isObject(self.next.router)
) {
  const router = self.next.router
  if ('push' in router && typeof router.push == 'function')
    router.push = (push => (url: string, as: unknown, options: unknown) => {
      if (location.pathname == '/community/tips/write')
        location.assign(url)
      else
        push(url, as, options)
    })(router.push.bind(router))

  if ('onPopState' in router && typeof router.onPopState == 'function') {
    const { onPopState } = router
    removeEventListener('popstate', onPopState as any)
    addEventListener('popstate', event => {
      if (
        'asPath' in router && typeof router.asPath == 'string' &&
        router.asPath.startsWith('/community/tips/write')
      ) {
        forcePrevent = true
        location.assign(event.state?.as)
      } else {
        onPopState(event)
      }
    })
  }
}
