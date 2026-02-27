export interface Job {
  id: number
  title: string
  company: string
  location: string
  salary: string
  type: string
  posted: string
  description: string
}

export interface MainLayoutProps {
  children: React.ReactNode
}

export interface MarketplaceItem {
  id: number
  name: string
  price: number
  category: string
  stock: number
  image: string
  description: string
}

export interface ItemCardProps {
  item: MarketplaceItem
  onSelect: (item: MarketplaceItem) => void
}

export interface Transaction {
  id: string
  date: string
  description: string
  type: 'income' | 'expense'
  amount: number
  status: 'completed' | 'pending' | 'failed'
  category: string
}
