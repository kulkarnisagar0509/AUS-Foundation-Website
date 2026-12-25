import { Check, Share2 } from 'lucide-react'
import { useState } from 'react'

import { useToast } from '../../lib/toast.js'

/**
 * Shares the homepage with the device's share sheet where available, or copies
 * the link. The toast reports what actually happened.
 */
export default function ShareButton() {
  const notify = useToast()
  const [copied, setCopied] = useState(false)

  async function share() {
    const url = `${window.location.origin}/`
    const data = { title: 'AUS Foundation', text: 'Supporting children and youth with disabilities across Canada.', url }
    try {
      if (navigator.share) {
        await navigator.share(data)
        notify('Thank you for sharing AUS Foundation.')
        return
      }
      await navigator.clipboard.writeText(url)
      setCopied(true)
      notify('Link copied. Paste it anywhere to share AUS Foundation.')
    } catch (error) {
      // Closing the share sheet is not an error worth reporting.
      if (error?.name === 'AbortError') return
      notify(`We could not copy the link automatically. You can share this address: ${url}`, 'error')
    }
  }

  return (
    <button type="button" className="btn btn--secondary share__button" onClick={share}>
      <span>{copied ? 'Link copied' : 'Share our work'}</span>
      {copied ? (
        <Check className="btn__icon" aria-hidden="true" size={18} strokeWidth={2.25} />
      ) : (
        <Share2 className="btn__icon" aria-hidden="true" size={18} strokeWidth={2.25} />
      )}
    </button>
  )
}
