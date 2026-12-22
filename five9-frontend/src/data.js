export function buildProfile(username) {
  const typed = (username || "").trim();
  const email = typed.includes("@")
    ? typed
    : typed
      ? `${typed.toLowerCase().replace(/\s+/g, ".")}@smartbooking.com`
      : "paul.howard@smartbooking.com";

  let display = "Paul Howard";
  if (typed.includes("@")) {
    display = typed
      .split("@")[0]
      .replace(/[._-]+/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  } else if (typed) {
    display = typed;
  }

  return {
    username: typed || "paul.howard",
    display,
    email,
    company: "SmartBooking.com",
    extension: "4315",
    softphone: "72519084",
  };
}

export const skills = [
  {
    name: "Corporate Sales",
    detail: "We're expecting a big amount of calls today, move through them swiftly.",
    calls: 15,
    callbacks: 3,
    time: "10:32",
  },
  {
    name: "Events 2014",
    detail: "20% Event Insurance. Good thru 6/1/2014",
    calls: 10,
    callbacks: 6,
    time: "12:46",
  },
  {
    name: "Pre-Sale Questions",
    detail: "All sales questions should be transferred to Mark Spencer (ext. 2129)",
    calls: 7,
    callbacks: 7,
    time: "9:05",
  },
  {
    name: "Reservations",
    detail: "Long weekend is coming up, expect more calls today",
    calls: 6,
    callbacks: 0,
    time: "8:03",
  },
  {
    name: "Warranty Special",
    detail: "It's the last day of the special so make sure to mention that on the calls.",
    calls: 5,
    callbacks: 0,
    time: "5:58",
  },
  {
    name: "Billing Questions",
    detail: "(you are not assigned to this skill)",
    calls: 3,
    callbacks: 1,
    time: "2:19",
    unassigned: true,
  },
];

export const interactions = [
  { key: "phone", count: 7, aht: "9:23", queue: 24, wait: "3:15" },
  { key: "preview", count: 12, aht: "6:11", queue: 9, wait: "1:40" },
  { key: "email", count: 34, aht: "2:41:05", queue: 129, wait: "32:05" },
  { key: "social", count: 14, aht: "4:19", queue: 82, wait: "8:39" },
];

export const emails = [
  {
    id: 1,
    from: "Northwind Travel",
    subject: "Group reservation for June 14",
    time: "8:14 AM",
    preview: "We need 24 rooms and a shuttle from the airport. Can you confirm the event rate?",
    body: "Hello,\n\nWe are booking a corporate offsite and need 24 rooms for June 14–16, plus airport pickup. Please confirm the event insurance rate is still 20% through the promotion window.\n\nThanks,\nNorthwind Travel",
  },
  {
    id: 2,
    from: "Mark Spencer",
    subject: "Transfer pre-sale questions to ext. 2129",
    time: "9:02 AM",
    preview: "Reminder: pricing questions that are not on the published sheet come to me.",
    body: "Team,\n\nIf a caller asks for custom pricing, transfer them to me at extension 2129. Standard package questions can stay in Pre-Sale.\n\nMark",
  },
  {
    id: 3,
    from: "Billing Desk",
    subject: "Invoice 44821 needs a callback",
    time: "10:41 AM",
    preview: "Customer says the warranty credit did not post. Skill queue is Billing Questions.",
    body: "Invoice 44821 was paid on Monday. The warranty credit is still open. Please call the customer back and document the disposition as Sale Closed only if the credit is accepted.",
  },
  {
    id: 4,
    from: "Events Desk",
    subject: "Last day of the warranty special",
    time: "11:20 AM",
    preview: "Mention the special before you wrap the call. It ends tonight.",
    body: "It's the last day of the warranty special. Mention it on every sales call before you set the disposition.",
  },
  {
    id: 5,
    from: "Avery Cole",
    subject: "Re: reservation change",
    time: "12:05 PM",
    preview: "Can we move the Friday arrival to Saturday without a change fee?",
    body: "Hi,\n\nCan we move our Friday arrival to Saturday? There are four guests on the reservation.\n\nAvery Cole",
  },
];

export const voicemails = [
  { id: 1, from: "Sarah Chen", number: "(415) 555-0148", length: "0:42", time: "7:58 AM", note: "Asking about the corporate sales queue." },
  { id: 2, from: "Unknown", number: "(702) 555-0194", length: "1:05", time: "8:36 AM", note: "Wants a callback on a reservation." },
  { id: 3, from: "Luis Ortega", number: "(212) 555-0177", length: "0:28", time: "9:12 AM", note: "Billing question, invoice 44821." },
  { id: 4, from: "Events Hotline", number: "(800) 555-0110", length: "0:16", time: "10:02 AM", note: "Confirming the June event hold." },
];

export const chats = [
  { id: 1, name: "Website visitor", skill: "Pre-Sale Questions", wait: "0:42", text: "Do you still have the event insurance add-on?" },
  { id: 2, name: "Jamie Patel", skill: "Reservations", wait: "1:18", text: "I need to add a guest to Saturday's booking." },
  { id: 3, name: "Chris Adeyemi", skill: "Corporate Sales", wait: "2:03", text: "Can someone call me about a 50-seat order?" },
  { id: 4, name: "Priya Nair", skill: "Warranty Special", wait: "0:11", text: "Is the warranty special still available today?" },
];

export const socialItems = [
  { id: 1, network: "Facebook", author: "Harbor Events", text: "Trying to book a private tour for 18 people this weekend.", time: "6m" },
  { id: 2, network: "X", author: "@citybreaks", text: "Your hold queue has been over 30 minutes. Can an agent jump in?", time: "14m" },
  { id: 3, network: "Instagram", author: "lena.travels", text: "Loved the event package. How do I add insurance after checkout?", time: "28m" },
];

export const contacts = [
  { name: "Mark Spencer", title: "Pre-Sale lead", phone: "(415) 555-2129", ext: "2129", skill: "Pre-Sale Questions" },
  { name: "Sarah Chen", title: "Corporate account", phone: "(415) 555-0148", ext: "2204", skill: "Corporate Sales" },
  { name: "Luis Ortega", title: "Billing contact", phone: "(212) 555-0177", ext: "2140", skill: "Billing Questions" },
  { name: "Avery Cole", title: "Guest", phone: "(503) 555-0166", ext: "—", skill: "Reservations" },
  { name: "Jamie Patel", title: "Repeat guest", phone: "(646) 555-0182", ext: "—", skill: "Reservations" },
  { name: "Northwind Travel", title: "Agency", phone: "(800) 555-0133", ext: "2301", skill: "Events 2014" },
];

export const reportTabs = [
  "Call State Daily By Agent",
  "Agent State Interval By Agent",
  "Agent Event Detail By Agent",
  "Agent Login/Logout Report",
  "Call Detail Report By Agent",
  "Agent Statistics by Skill Daily",
];

export const callVolume = [
  { day: "02/10", inbound: 12, outbound: 4, internal: 2 },
  { day: "02/11", inbound: 18, outbound: 6, internal: 3 },
  { day: "02/12", inbound: 22, outbound: 5, internal: 2 },
  { day: "02/13", inbound: 36, outbound: 8, internal: 4 },
  { day: "02/14", inbound: 78, outbound: 10, internal: 6 },
  { day: "02/15", inbound: 48, outbound: 9, internal: 4 },
  { day: "02/16", inbound: 44, outbound: 7, internal: 3 },
];

export const heatDays = ["02/18", "02/19", "02/20", "02/21", "02/22", "02/23", "02/24"];
export const heatHours = ["8a", "9a", "10a", "11a", "12p", "1p", "2p", "3p", "4p", "5p"];
export const heatValues = [
  [0, 1, 2, 2, 3, 2, 1, 2, 1, 0],
  [1, 1, 2, 3, 4, 3, 2, 2, 1, 1],
  [0, 1, 1, 2, 3, 4, 3, 2, 1, 0],
  [1, 2, 3, 3, 4, 3, 2, 2, 2, 1],
  [0, 1, 2, 2, 2, 3, 2, 1, 1, 0],
  [0, 0, 1, 1, 2, 2, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 2, 1, 0, 0, 0],
];
