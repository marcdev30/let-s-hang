import { atom } from "recoil";
import { EventDraft } from "../backend/types";

export const eventDraftAtom = atom<EventDraft | null>({
  key: "eventDraft",
  default: null,
});
