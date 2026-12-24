import '@fontsource-variable/archivo/wdth.css'
import './styles.css'

const form = document.querySelector<HTMLFormElement>('#estimate')
if (form) setUpForm(form)

function setUpForm(form: HTMLFormElement) {
  const status = form.querySelector<HTMLElement>('.form-status')!
  const button = form.querySelector<HTMLButtonElement>('button')!
  const callUs = `Please call ${form.dataset.phone} instead.`
  const messages: Record<string, string> = {
    name: 'Enter your name.',
    phone: 'Enter a phone number with at least 10 digits.',
    job: 'Tell us briefly what needs doing.',
  }

  const isValid = (id: string, value: string) =>
    id === 'phone' ? value.replace(/\D/g, '').length >= 10 : value.trim() !== ''

  function check(id: string): boolean {
    const input = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#${id}`)!
    const error = form.querySelector<HTMLElement>(`#${id}-error`)!
    const ok = isValid(id, input.value)
    error.hidden = ok
    error.textContent = ok ? '' : messages[id]
    input.setAttribute('aria-invalid', String(!ok))
    return ok
  }

  function say(text: string, kind: 'ok' | 'problem') {
    status.textContent = text
    status.dataset.kind = kind
    status.focus()
  }

  // Once a field has shown an error, clear it as soon as it is fixed.
  form.addEventListener('input', (e) => {
    const el = e.target as HTMLElement
    if (el.getAttribute('aria-invalid') === 'true') check(el.id)
  })

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    status.textContent = ''
    const bad = Object.keys(messages).filter((id) => !check(id))
    if (bad.length > 0) {
      form.querySelector<HTMLElement>(`#${bad[0]}`)!.focus()
      return
    }

    const endpoint = form.dataset.endpoint
    if (!endpoint) {
      say(`Nothing was sent: this form isn’t connected yet. ${callUs}`, 'problem')
      return
    }

    button.disabled = true
    button.textContent = 'Sending…'
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(20_000),
      })
      if (!response.ok) throw new Error(`Form service answered ${response.status}`)
      form.reset()
      say('Thank you. Your request was sent.', 'ok')
    } catch {
      say(`We couldn’t confirm that your request was sent. ${callUs}`, 'problem')
    } finally {
      button.disabled = false
      button.textContent = 'Send request'
    }
  })
}
