import type { ComponentType } from 'react'

import { template as sponsorshipConfirmation } from './sponsorship-confirmation'
import { template as sponsorshipNotification } from './sponsorship-notification'
import { template as newsletterWelcome } from './newsletter-welcome'
import { template as voteNotifyConfirmation } from './vote-notify-confirmation'
import { template as contactConfirmation } from './contact-confirmation'
import { template as contactNotification } from './contact-notification'
import { template as registrationConfirmation } from './registration-confirmation'

export interface TemplateEntry {
  component: ComponentType<any>
  subject: string | ((data: Record<string, any>) => string)
  displayName?: string
  previewData?: Record<string, any>
  /** Fixed recipient — overrides caller-provided recipientEmail when set. */
  to?: string
}

/**
 * Template registry — maps template names to their React Email components.
 * Import and register new templates here after creating them in this directory.
 */
export const TEMPLATES: Record<string, TemplateEntry> = {
  'sponsorship-confirmation': sponsorshipConfirmation,
  'sponsorship-notification': sponsorshipNotification,
  'newsletter-welcome': newsletterWelcome,
  'vote-notify-confirmation': voteNotifyConfirmation,
  'contact-confirmation': contactConfirmation,
  'contact-notification': contactNotification,
  'registration-confirmation': registrationConfirmation,
}
