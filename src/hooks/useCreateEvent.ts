import { useSetRecoilState } from "recoil";
import { eventDraftAtom } from "../state/event.atom";
import { eventService } from "../backend/event.service";

export function useCreateEvent() {
  const setEvent = useSetRecoilState(eventDraftAtom);

  return async (event: any) => {
    const created = await eventService.createEvent(event);
    setEvent(created);
  };
}
