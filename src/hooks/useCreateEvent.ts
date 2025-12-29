import { useSetRecoilState } from "recoil";
import { eventDraftAtom } from "../state/event.atom";
import { eventService } from "../backend/event.service";
import { EventDraft } from "../backend/types";

export function useCreateEvent() {
  const setEvent = useSetRecoilState(eventDraftAtom);

  return async (event: EventDraft) => {
    const created = await eventService.createEvent(event);
    setEvent(created);
    console.log("Event created:", created);
    return created;
  };
}
