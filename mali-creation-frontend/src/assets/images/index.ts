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

export const serviceVisuals = [
  {
    key: "shop",
    label: localImageLabels.shop,
    title: "Shop LED Board",
    categoryName: "Shop Boards",
  },
  {
    key: "birthday",
    label: localImageLabels.birthday,
    title: "Birthday Light Board",
    categoryName: "Birthday Boards",
  },
  {
    key: "wedding",
    label: localImageLabels.wedding,
    title: "Wedding Light Board",
    categoryName: "Wedding Boards",
  },
  {
    key: "name",
    label: localImageLabels.name,
    title: "Name Board",
    categoryName: "Name Boards",
  },
  {
    key: "business",
    label: localImageLabels.business,
    title: "Business Sign Board",
    categoryName: "Business Boards",
  },
  {
    key: "room",
    label: localImageLabels.room,
    title: "Room Decor Light",
    categoryName: "Room Decor",
  },
] satisfies Array<{
  key: LocalImageKey;
  label: string;
  title: string;
  categoryName: string;
}>;

export const galleryPlaceholderVisuals = [
  {
    title: "Golden Shop Name Board",
    categoryName: "Shop Boards",
    label: localImageLabels.shop,
  },
  {
    title: "Birthday Glow Board",
    categoryName: "Birthday Boards",
    label: localImageLabels.birthday,
  },
  {
    title: "Wedding Name Light",
    categoryName: "Wedding Boards",
    label: localImageLabels.wedding,
  },
  {
    title: "Room Decor Light",
    categoryName: "Room Decor",
    label: localImageLabels.room,
  },
  {
    title: "Business Logo Board",
    categoryName: "Business Boards",
    label: localImageLabels.logo,
  },
  {
    title: "Custom Name Board",
    categoryName: "Name Boards",
    label: localImageLabels.name,
  },
];
