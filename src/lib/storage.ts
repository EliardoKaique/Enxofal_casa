import type { AppData, Room } from '../types'
const KEY = 'casa-nova-data-v1'
export const initialRooms: Room[] = [
  {id:'cozinha',name:'Cozinha',icon:'🍽️',color:'#d9e8df'},
  {id:'sala',name:'Sala',icon:'🛋️',color:'#e9e1d5'},
  {id:'quarto',name:'Quarto do casal',icon:'🛏️',color:'#e8dfea'},
  {id:'banheiro',name:'Banheiro',icon:'🛁',color:'#dce9ed'},
  {id:'lavanderia',name:'Lavanderia',icon:'🧺',color:'#e7e8d8'},
  {id:'externa',name:'Área externa',icon:'🌿',color:'#dce9d9'},
  {id:'escritorio',name:'Escritório',icon:'💻',color:'#e1e5ef'},
  {id:'garagem',name:'Garagem',icon:'🚗',color:'#e6e3df'},
  {id:'decoracao',name:'Decoração',icon:'🪴',color:'#efe2dc'},
  {id:'outros',name:'Outros',icon:'📦',color:'#e6e6e2'}
]
export const emptyData: AppData = { rooms: initialRooms, items: [], budget: 15000 }
export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyData
    const parsed = JSON.parse(raw) as AppData
    return { ...emptyData, ...parsed, rooms: parsed.rooms ?? initialRooms, items: parsed.items ?? [] }
  } catch { return emptyData }
}
export function saveData(data: AppData) { localStorage.setItem(KEY, JSON.stringify(data)) }
export function exportCSV(items: AppData['items'], rooms: Room[]) {
  const header = ['Item','Cômodo','Quantidade','Comprados','Status','Prioridade','Preço estimado','Preço pago','Loja','Data da compra','Link','Observações']
  const rows = items.map(i => [i.name, rooms.find(r=>r.id===i.roomId)?.name ?? '', i.quantity, i.boughtQty, i.status, i.priority, i.estimatedPrice, i.paidPrice, i.store, i.purchaseDate, i.url, i.notes])
  const csv = [header,...rows].map(row=>row.map(v=>`"${String(v ?? '').replaceAll('"','""')}"`).join(';')).join('\n')
  const blob = new Blob(['\ufeff'+csv], {type:'text/csv;charset=utf-8;'})
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'casa-nova-enxoval.csv'; a.click(); URL.revokeObjectURL(a.href)
}