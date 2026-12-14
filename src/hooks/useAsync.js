import { useEffect, useState } from 'react'
import { toUserMessage } from '../lib/api/errors'

/** Runs an async loader when deps change; returns { status, data, error, retry }. */
export default function useAsync(loader, deps = []) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })
  const [nonce, setNonce] = useState(0)
  useEffect(() => {
    let alive = true
    setState((s) => ({ ...s, status: 'loading', error: null }))
    loader()
      .then((data) => alive && setState({ status: 'success', data, error: null }))
      .catch((err) => alive && setState({ status: 'error', data: null, error: err }))
    return () => { alive = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, nonce])
  // The message is resolved at render time so it follows the active language.
  return { ...state, error: state.error == null ? null : toUserMessage(state.error), retry: () => setNonce((n) => n + 1) }
}
