export type LocalImageKey =
  | "shop"
  | "birthday"
  | "wedding"
  | "name"
  | "business"
  | "room"
  | "logo"
  | "event";

export const localImageLabels: Record<LocalImageKey, string> = {
  shop: "SHOP",
  birthday: "BDAY",
  wedding: "LOVE",
  name: "NAME",
  business: "SIGN",
  room: "ROOM",
  logo: "LOGO",
  event: "EVNT",
};
