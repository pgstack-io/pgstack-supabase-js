import { setContext } from './index'

const fakeSupabase = (...results: any[]) => {
  const rpc = jest.fn()
  results.forEach((r) => rpc.mockResolvedValueOnce(r))
  return { rpc }
}

describe('setContext', () => {
  it('calls the pgstack_set_context RPC with a JSON context', async () => {
    const supabase = fakeSupabase({ error: null })

    await setContext(supabase, { method: 'GET', endpoint: '/todos' })

    expect(supabase.rpc).toHaveBeenCalledTimes(1)
    expect(supabase.rpc).toHaveBeenCalledWith('pgstack_set_context', {
      context: JSON.stringify({ method: 'GET', endpoint: '/todos' }),
    })
  })

  it('falls back to the previous RPC name when the function is missing', async () => {
    const supabase = fakeSupabase({ error: { code: 'PGRST202' } }, { error: null })

    await setContext(supabase, { a: 1 })

    expect(supabase.rpc.mock.calls.map((c) => c[0])).toEqual(['pgstack_set_context', 'bemi_set_context'])
  })

  it('does not fall back on other errors', async () => {
    const supabase = fakeSupabase({ error: { code: '42501' } })

    await setContext(supabase, { a: 1 })

    expect(supabase.rpc).toHaveBeenCalledTimes(1)
  })

  it('ignores empty, non-object and oversized contexts', async () => {
    const supabase = fakeSupabase()

    await setContext(supabase, {})
    await setContext(supabase, null)
    await setContext(supabase, [1])
    await setContext(supabase, { big: 'x'.repeat(1_000_001) })

    expect(supabase.rpc).not.toHaveBeenCalled()
  })

  it('logs the result only when requested', async () => {
    const log = jest.spyOn(console, 'log').mockImplementation(() => {})
    const supabase = fakeSupabase({ error: null }, { error: null })

    await setContext(supabase, { a: 1 })
    expect(log).not.toHaveBeenCalled()

    await setContext(supabase, { a: 1 }, { log: true })
    expect(log).toHaveBeenCalledTimes(1)
    log.mockRestore()
  })
})
