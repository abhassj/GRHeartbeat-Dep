import { clients } from '@/data/clients'
import { sampleClients } from '@/data/fixtures/clients.sample'

/*
 * Client logos. Real list if it has entries; otherwise neutral "Client logo" tiles in
 * development only (not in demo builds: they read as unfinished, and invented logos would
 * mislead); otherwise [] — and an empty list means the clients section is not rendered.
 */
export const getClients = () => {
  if (clients.length) return clients
  if (import.meta.env.DEV) return sampleClients
  return []
}

export const hasClients = () => getClients().length > 0

export const isUsingSampleClients = () => getClients().some((client) => client.sample)
