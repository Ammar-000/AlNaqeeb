'use client'

import { useActionState } from 'react'
import { submitContactForm, type ContactFormState } from '@/app/actions'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const initialState: ContactFormState = { status: 'idle', message: '' }

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactForm, initialState)

  return (
    <form action={formAction} className="grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="name">Full name</Label>
        <Input id="name" name="name" required autoComplete="name" className="h-11 rounded-xl" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="h-11 rounded-xl"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="h-11 rounded-xl"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="message">How can we help?</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          className="rounded-xl"
          placeholder="Tell us about the exchange or transfer you need."
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {pending ? 'Sending…' : 'Send Enquiry'}
      </button>

      <p
        aria-live="polite"
        className={
          state.status === 'error'
            ? 'text-sm leading-relaxed font-medium text-destructive'
            : 'text-sm leading-relaxed font-medium text-brand'
        }
      >
        {state.message || '\u00A0'}
      </p>
    </form>
  )
}
