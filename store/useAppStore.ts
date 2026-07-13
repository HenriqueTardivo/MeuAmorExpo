import { create } from 'zustand';

/** Quem é responsável por uma tarefa / a quem uma data pertence. */
export type Who = 'you' | 'partner';

export type Task = {
  id: string;
  title: string;
  who: Who;
  done: boolean;
};

export type ImportantDate = {
  id: string;
  title: string;
  /** Data ISO (YYYY-MM-DD). */
  date: string;
};

export type Partner = {
  name: string;
  connected: boolean;
};

/** Avatar escolhido no cadastro (foto da galeria ou imagem predefinida). */
export type Avatar =
  | { type: 'photo'; uri: string }
  | { type: 'preset'; id: string }
  | null;

type AppState = {
  // Auth / pareamento (mock)
  authenticated: boolean;
  /** Perfil completo (nome/nascimento/foto informados no primeiro acesso). */
  profileComplete: boolean;
  userName: string;
  userEmail: string;
  /** Data de nascimento (ISO YYYY-MM-DD). */
  birthDate: string;
  avatar: Avatar;
  partner: Partner;
  inviteCode: string;

  // Dados do casal (mock)
  tasks: Task[];
  dates: ImportantDate[];

  // Preferências
  notificationsOn: boolean;

  // Ações — auth
  /** Cria conta (social ou e-mail): exige completar o perfil depois. */
  signUp: (email?: string) => void;
  /** Login de usuário existente (mock): perfil já completo. */
  login: (email?: string) => void;
  /** Salva os dados coletados no fluxo de cadastro (nome/nascimento/foto). */
  completeProfile: (data: {
    name: string;
    birthDate: string;
    avatar?: Avatar;
  }) => void;
  signOut: () => void;
  connectPartner: (name?: string) => void;
  disconnectPartner: () => void;

  // Ações — tarefas
  toggleTask: (id: string) => void;
  addTask: (title: string, who: Who) => void;
  removeTask: (id: string) => void;

  // Ações — datas
  addDate: (title: string, date: string) => void;
  removeDate: (id: string) => void;

  // Preferências
  toggleNotifications: () => void;
};

const uid = () => Math.random().toString(36).slice(2, 10);

// Datas mock relativas a hoje, para a contagem regressiva fazer sentido.
const inDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

export const useAppStore = create<AppState>((set) => ({
  authenticated: false,
  profileComplete: false,
  userName: 'Você',
  userEmail: 'voce@email.com',
  birthDate: '',
  avatar: null,
  partner: { name: 'Ana', connected: true },
  inviteCode: 'AB3X9K',

  tasks: [
    { id: uid(), title: 'Reservar mesa no restaurante', who: 'you', done: false },
    { id: uid(), title: 'Comprar presente de aniversário', who: 'partner', done: false },
    { id: uid(), title: 'Organizar fotos da viagem', who: 'you', done: true },
    { id: uid(), title: 'Planejar fim de semana', who: 'partner', done: false },
  ],

  dates: [
    { id: uid(), title: 'Aniversário de namoro', date: inDays(128) },
    { id: uid(), title: 'Aniversário da Ana', date: inDays(210) },
  ],

  notificationsOn: true,

  signUp: (email) =>
    set((s) => ({
      authenticated: true,
      profileComplete: false,
      userEmail: email ?? s.userEmail,
    })),
  login: (email) =>
    set((s) => ({
      authenticated: true,
      profileComplete: true,
      userEmail: email ?? s.userEmail,
    })),
  completeProfile: ({ name, birthDate, avatar }) =>
    set((s) => ({
      profileComplete: true,
      userName: name.trim() || s.userName,
      birthDate: birthDate.trim(),
      avatar: avatar ?? s.avatar,
    })),
  signOut: () => set({ authenticated: false, profileComplete: false }),
  connectPartner: (name) =>
    set((s) => ({ partner: { name: name ?? s.partner.name, connected: true } })),
  disconnectPartner: () =>
    set((s) => ({ partner: { ...s.partner, connected: false } })),

  toggleTask: (id) =>
    set((s) => ({
      tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    })),
  addTask: (title, who) =>
    set((s) => ({ tasks: [...s.tasks, { id: uid(), title, who, done: false }] })),
  removeTask: (id) =>
    set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

  addDate: (title, date) =>
    set((s) => ({ dates: [...s.dates, { id: uid(), title, date }] })),
  removeDate: (id) =>
    set((s) => ({ dates: s.dates.filter((d) => d.id !== id) })),

  toggleNotifications: () => set((s) => ({ notificationsOn: !s.notificationsOn })),
}));
