export type Status = 'pending' | 'researching' | 'planned' | 'bought'
export type Priority = 'high' | 'medium' | 'low'
export interface Room { id: string; name: string; icon: string; color: string }
export interface Item {
  id: string; roomId: string; name: string; quantity: number; boughtQty: number;
  estimatedPrice: number; paidPrice: number; store: string; url: string;
  notes: string; purchaseDate: string; status: Status; priority: Priority; photo: string
}
export interface AppData { rooms: Room[]; items: Item[]; budget: number }