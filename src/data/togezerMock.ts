export type EventItem = {
  id: string;
  title: string;
  place: string;
  time: string;
  attendees: number;
  tag: string;
  image: string;
};

export const MOCK_EVENTS: EventItem[] = [
  {
    id: '1',
    title: 'Randonnée au lever du soleil',
    place: 'Col de Vence',
    time: 'Sam. 7 h 30',
    attendees: 24,
    tag: 'Nature',
    image:
      'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '2',
    title: "Afterwork créatif au bord de l'eau",
    place: 'Nice, Promenade',
    time: 'Ven. 19 h 00',
    attendees: 18,
    tag: 'Networking',
    image:
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '3',
    title: 'Soirée jeux et rencontres',
    place: 'Cannes centre',
    time: 'Dim. 20 h 00',
    attendees: 42,
    tag: 'Convivial',
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=900&q=80',
  },
];

export const MOCK_MESSAGES = [
  { id: 'm1', name: 'Léa', preview: 'Tu viens à la rando de samedi ?', unread: true },
  { id: 'm2', name: 'Groupe Café créatif', preview: 'Nouvelle invitation : atelier photo', unread: true },
  { id: 'm3', name: 'Thomas', preview: "Merci pour l'organisation !", unread: false },
];

export const CHART_WEEKS = [
  { label: 'Lun', value: 42 },
  { label: 'Mar', value: 68 },
  { label: 'Mer', value: 55 },
  { label: 'Jeu', value: 81 },
  { label: 'Ven', value: 92 },
  { label: 'Sam', value: 76 },
  { label: 'Dim', value: 63 },
];
