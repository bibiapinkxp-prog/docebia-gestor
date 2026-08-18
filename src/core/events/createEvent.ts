import { EventPayloads } from './EventPayloads';
import { EventType } from './EventTypes';

export type AppEventPayloads = EventPayloads;

export function createEventPayload<K extends keyof EventPayloads>(
  publisherModule: string,
  payloadData: Omit<EventPayloads[K], 'eventId' | 'publishedAt' | 'publisherModule'>
): EventPayloads[K] {
  return {
    ...payloadData,
    eventId: `evt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    publishedAt: new Date(),
    publisherModule,
  } as unknown as EventPayloads[K];
}