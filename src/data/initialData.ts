import type { Column } from './types'

export const avatars = {
  a1: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80',
  a2: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80',
  a3: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80',
  a4: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80',
  a5: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80',
  a6: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80',
  user: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=facearea&facepad=2&w=128&h=128&q=80',
}

export const cardImages = {
  poppies:
    'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=80',
  plant:
    'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80',
  dog:
    'https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=600&q=80',
  appDesign: '/mobile-design.svg',
}

export const initialColumns: Column[] = [
  {
    id: 'todo',
    title: 'To Do',
    accent: '#5030E5',
    tasks: [
      {
        id: 'brainstorming',
        title: 'Brainstorming',
        priority: 'low',
        description:
          "Brainstorming brings team members' diverse experience into play.",
        comments: 12,
        files: 0,
        members: [avatars.a1, avatars.a2, avatars.a3],
      },
      {
        id: 'research',
        title: 'Research',
        priority: 'high',
        description:
          'User research helps you to create an optimal product for users.',
        comments: 10,
        files: 3,
        members: [avatars.a4, avatars.a5],
      },
      {
        id: 'wireframes',
        title: 'Wireframes',
        priority: 'high',
        description:
          'Low fidelity wireframes include the most basic content and visuals.',
        comments: 8,
        files: 4,
        members: [avatars.a1, avatars.a3],
      },
      {
        id: 'kickoff',
        title: 'Kick-off Meeting',
        priority: 'low',
        description:
          'Set up project goals, deliverables, and weekly checkpoints with the team.',
        comments: 6,
        files: 2,
        members: [avatars.a2, avatars.a4],
      },
    ],
  },
  {
    id: 'progress',
    title: 'On Progress',
    accent: '#FFA500',
    tasks: [
      {
        id: 'onboarding',
        title: 'Onboarding Illustrations',
        priority: 'low',
        images: [cardImages.poppies],
        imageLayout: 'single',
        comments: 14,
        files: 15,
        members: [avatars.a2, avatars.a4, avatars.a6],
      },
      {
        id: 'moodboard',
        title: 'Moodboard',
        priority: 'low',
        images: [cardImages.plant, cardImages.dog],
        imageLayout: 'duo',
        comments: 9,
        files: 10,
        members: [avatars.a5],
      },
      {
        id: 'icons-set',
        title: 'Icon Set',
        priority: 'high',
        description:
          'Pick a coherent line-icon set for navigation, status, and quick actions.',
        comments: 7,
        files: 5,
        members: [avatars.a1, avatars.a2],
      },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    accent: '#8BC48A',
    tasks: [
      {
        id: 'mobile-app-design',
        title: 'Mobile App Design',
        priority: 'completed',
        images: [cardImages.appDesign],
        imageLayout: 'single',
        comments: 12,
        files: 15,
        members: [avatars.a3],
      },
      {
        id: 'design-system',
        title: 'Design System',
        priority: 'completed',
        description: 'It just needs to adapt the UI from what you did before',
        comments: 12,
        files: 15,
        members: [avatars.a1, avatars.a4, avatars.a6],
      },
    ],
  },
]
