export const NAVIGATION_ITEMS = [
  {
    id: 'overview',
    label: 'Обзор',
    description: 'Главная страница проекта, основная идея и быстрый переход к разделам.',
  },
  {
    id: 'programs',
    label: 'Программы',
    description: 'Программы и направления, с которыми работает команда.',
  },
  {
    id: 'research',
    label: 'Исследования',
    description: 'Исследования, наблюдения и материалы проекта.',
  },
  {
    id: 'team',
    label: 'Команда',
    description: 'Люди, которые работают над проектом.',
  },
  {
    id: 'publications',
    label: 'Публикации',
    description: 'Статьи, заметки и другие публикации проекта.',
  },
  {
    id: 'contact',
    label: 'Связаться',
    description: 'Контакты и форма для связи с командой.',
  },
] as const

export type NavigationItem = (typeof NAVIGATION_ITEMS)[number]
export type SectionId = NavigationItem['id']

export function isSectionId(value: string): value is SectionId {
  return NAVIGATION_ITEMS.some((item) => item.id === value)
}
