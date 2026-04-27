export type EventStatus = "live" | "upcoming" | "completed";

export interface Guest {
  id: string;
  name: string;
  role: string;
}

export interface Registration {
  id: string;
  studentName: string;
  guidername: string;
  eventId: string;
  eventType: "song" | "dance";
  title: string;
}

export interface FestEvent {
  id: string;
  name: string;
  time: string;
  date: string;
  location: string;
  status: EventStatus;
  category: string;
  participants: number;
  /** Sequential order in which events run, one after the other */
  order: number;
  /** Duration of the event in minutes (used to auto-progress live → completed) */
  durationMinutes: number;
  /** Guests / performers featured at this event */
  guests: Guest[];
}

const LOCATION = "Vidhyavahini First Grade and PU College, Tumkur";

/**
 * Events run sequentially in the order below. The first event starts immediately,
 * each subsequent event starts the moment the previous one completes.
 * Status is derived live in `useEventStatuses()` based on elapsed time.
 */
export const events: FestEvent[] = [
  // ---------- Day 1 ----------
  { id: "e1",  order: 1,  name: "Bharatanatyam Showcase",   time: "10:00 AM", date: "Day 1", location: LOCATION, status: "completed", category: "Indian Classical", participants: 480,  durationMinutes: 2,
    guests: [
      { id: "g1a", name: "Smt. Ananya Iyer",     role: "Lead Performer" },
      { id: "g1b", name: "Guru Padmaja Rao",     role: "Chief Guest" },
    ] },
  { id: "e2",  order: 2,  name: "Kathak Recital",           time: "12:00 PM", date: "Day 1", location: LOCATION, status: "live",      category: "Indian Classical", participants: 1200, durationMinutes: 2,
    guests: [
      { id: "g2a", name: "Pandit Rajeshwar Mishra", role: "Chief Guest" },
      { id: "g2b", name: "Meera Joshi",          role: "Lead Performer" },
    ] },
  { id: "e3",  order: 3,  name: "Garba & Dandiya Raas",     time: "2:30 PM",  date: "Day 1", location: LOCATION, status: "upcoming",  category: "Gujarati",         participants: 340,  durationMinutes: 2,
    guests: [
      { id: "g3a", name: "Falguni Pathak Tribute Group", role: "Headliners" },
      { id: "g3b", name: "Mrs. Kavita Shah",     role: "Choreographer" },
    ] },
  { id: "e4",  order: 4,  name: "Japanese Taiko Drumming",  time: "5:00 PM",  date: "Day 1", location: LOCATION, status: "upcoming",  category: "Japanese",         participants: 150,  durationMinutes: 2,
    guests: [
      { id: "g4a", name: "Hiroshi Tanaka",       role: "Master Drummer" },
      { id: "g4b", name: "Sakura Ensemble",      role: "Performers" },
    ] },
  { id: "e5",  order: 5,  name: "Bollywood Night",          time: "8:00 PM",  date: "Day 1", location: LOCATION, status: "upcoming",  category: "Bollywood",        participants: 720,  durationMinutes: 2,
    guests: [
      { id: "g5a", name: "DJ Aarav Khanna",      role: "Music Director" },
      { id: "g5b", name: "Riya Kapoor",          role: "Lead Dancer" },
      { id: "g5c", name: "Mr. Vikram Sethi",     role: "Special Guest" },
    ] },

  // ---------- Day 2 ----------
  { id: "e6",  order: 6,  name: "African Drum Circle",      time: "10:30 AM", date: "Day 2", location: LOCATION, status: "upcoming",  category: "African",          participants: 220,  durationMinutes: 2,
    guests: [
      { id: "g6a", name: "Kwame Mensah",         role: "Djembe Lead" },
      { id: "g6b", name: "Zola Adeyemi",         role: "Vocalist" },
    ] },
  { id: "e7",  order: 7,  name: "K-Pop Dance Cover",        time: "12:30 PM", date: "Day 2", location: LOCATION, status: "upcoming",  category: "Korean",           participants: 295,  durationMinutes: 2,
    guests: [
      { id: "g7a", name: "Seoul Beats Crew",     role: "Cover Group" },
      { id: "g7b", name: "Min-Ji Park",          role: "Guest Performer" },
    ] },
  { id: "e8",  order: 8,  name: "Bhangra Beats",            time: "3:00 PM",  date: "Day 2", location: LOCATION, status: "upcoming",  category: "Punjabi",          participants: 410,  durationMinutes: 2,
    guests: [
      { id: "g8a", name: "Harjeet Singh & Crew", role: "Lead Troupe" },
      { id: "g8b", name: "Dholi Bauji",          role: "Live Dhol" },
    ] },
  { id: "e9",  order: 9,  name: "Flamenco Fiesta",          time: "6:00 PM",  date: "Day 2", location: LOCATION, status: "upcoming",  category: "Spanish",          participants: 180,  durationMinutes: 2,
    guests: [
      { id: "g9a", name: "Isabella Moreno",      role: "Lead Dancer" },
      { id: "g9b", name: "Diego Romero",         role: "Guitarist" },
    ] },
  { id: "e10", order: 10, name: "Arabic Oud Night",         time: "8:30 PM",  date: "Day 2", location: LOCATION, status: "upcoming",  category: "Middle Eastern",   participants: 260,  durationMinutes: 2,
    guests: [
      { id: "g10a", name: "Yusuf Al-Hakim",        role: "Oud Maestro" },
      { id: "g10b", name: "Layla Hassan",          role: "Vocalist" },
    ] },
];

export const pollOptions = [
  { id: "p1", label: "Bollywood Night",        votes: 401, color: "from-pink-500 to-rose-500" },
  { id: "p2", label: "Garba & Dandiya Raas",   votes: 312, color: "from-amber-500 to-orange-500" },
  { id: "p3", label: "Bhangra Beats",          votes: 268, color: "from-yellow-500 to-amber-500" },
  { id: "p4", label: "K-Pop Dance Cover",      votes: 287, color: "from-purple-500 to-fuchsia-500" },
  { id: "p5", label: "Flamenco Fiesta",        votes: 187, color: "from-red-500 to-rose-500" },
];

// Sample registrations data for pre-fest display
export const sampleRegistrations: Registration[] = [
  { id: "r1", studentName: "Aarav Sharma", guidername: "Mrs. Priya Desai", eventId: "e5", eventType: "dance", title: "Bollywood Dreams" },
  { id: "r2", studentName: "Ananya Iyer", guidername: "Mr. Vikram Sethi", eventId: "e3", eventType: "dance", title: "Garba Glory" },
  { id: "r3", studentName: "Ravi Kumar", guidername: "Mrs. Sunita Nair", eventId: "e5", eventType: "song", title: "Baarish Ban Jaana" },
  { id: "r4", studentName: "Diya Patel", guidername: "Mr. Rohan Gupta", eventId: "e8", eventType: "dance", title: "Bhangra Express" },
  { id: "r5", studentName: "Nikhil Desai", guidername: "Mrs. Anjali Sharma", eventId: "e2", eventType: "dance", title: "Kathak Rhythm" },
  { id: "r6", studentName: "Pooja Singh", guidername: "Dr. Meera Joshi", eventId: "e9", eventType: "dance", title: "Flamenco Passion" },
  { id: "r7", studentName: "Arjun Verma", guidername: "Mr. Karan Singh", eventId: "e5", eventType: "song", title: "Tum Hi Ho" },
  { id: "r8", studentName: "Divya Menon", guidername: "Mrs. Lakshmi Rao", eventId: "e7", eventType: "dance", title: "K-Pop Revolution" },
  { id: "r9", studentName: "Yash Reddy", guidername: "Mr. Sanjay Kumar", eventId: "e3", eventType: "song", title: "Garba Song" },
  { id: "r10", studentName: "Shreya Sharma", guidername: "Mrs. Kavita Shah", eventId: "e1", eventType: "dance", title: "Bharatanatyam Beauty" },
  { id: "r11", studentName: "Advik Nair", guidername: "Mr. Rajesh Iyer", eventId: "e4", eventType: "dance", title: "Taiko Thunder" },
  { id: "r12", studentName: "Neha Gupta", guidername: "Ms. Zola Adeyemi", eventId: "e6", eventType: "dance", title: "African Beat" },
];
