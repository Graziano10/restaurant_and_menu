export type MenuCategoryId = 'antipasti' | 'primi' | 'secondi' | 'contorni' | 'dolci' | 'vini'
export type DietaryTag = 'vegetariano' | 'vegano' | 'senza-glutine' | 'firma'

export interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  category: MenuCategoryId
  subcategory?: string
  tags?: DietaryTag[]
  image?: string
}

export interface MenuCategory {
  id: MenuCategoryId
  label: string
  labelEn: string
  description: string
  icon: string
}

export interface Reservation {
  name: string
  email: string
  phone: string
  date: string
  time: string
  guests: number
  occasion?: string
  specialRequests?: string
}

export interface TeamMember {
  id: number
  name: string
  role: string
  bio: string
  image: string
}

export interface Award {
  id: number
  year: number
  title: string
  body: string
  icon: string
}
