/** Original illustrated test interiors. Not photographs of a real centre. */
export const testMedia = {
  privateOffice: "/test-media/private-office.jpg",
  coworking: "/test-media/coworking.jpg",
  meetingRoom: "/test-media/meeting-room.jpg",
  reception: "/test-media/reception.jpg",
  mailDesk: "/test-media/mail-desk.jpg",
  corridor: "/test-media/corridor.jpg",
  documents: "/test-media/documents.jpg",
  facade: "/test-media/facade.jpg",
} as const;

export type TestMediaKey = keyof typeof testMedia;
