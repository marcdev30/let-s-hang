import { EventDraft } from "./types";

export type BackendClient = {
  createEvent: (event: EventDraft) => Promise<EventDraft>;
};
