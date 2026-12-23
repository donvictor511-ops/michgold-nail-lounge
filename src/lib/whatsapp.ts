import { business } from '../data/business'

export function whatsappLink(message: string) {
  return 'https://wa.me/' + business.whatsapp + '?text=' + encodeURIComponent(message)
}

export function serviceMessage(service: string) {
  return 'Hello MICHGOLD NAIL LOUNGE, I would like to enquire about your ' + service + ' and book an appointment.'
}

export const academyMessage = 'Hello MICHGOLD NAIL LOUNGE, I would like to enquire about professional beauty training and registration.'
