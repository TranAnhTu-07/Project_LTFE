import type { Conversation, UserListItem } from '../types.ts'

const pad = (n: number) => String(n).padStart(2, '0')
const SERVER_OFFSET_MS = 7 * 60 * 60 * 1000 // Server dùng UTC (GMT+0), VN là UTC+7
export const conversationId = (type: 0 | 1, name: string) => `${type}-${name}`

export function toConversation(item: UserListItem): Conversation {
    return {
        id: conversationId(item.type, item.name),
        name: item.name,
        type: item.type === 1 ? 'room' : 'direct',
        actionTime: item.actionTime,
    }
}

export function nowActionTime() {
    const d = new Date(Date.now() - SERVER_OFFSET_MS)
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

export function formatTime(actionTime: string) {
    if (!actionTime) return ''
    const ts = Date.parse(actionTime.replace(' ', 'T'))
    if (Number.isNaN(ts)) return actionTime

    const d = new Date(ts + SERVER_OFFSET_MS)
    const now = new Date()

    const isToday =
        d.getFullYear() === now.getFullYear() &&
        d.getMonth() === now.getMonth() &&
        d.getDate() === now.getDate()

    if (isToday) {
        return `${pad(d.getHours())}:${pad(d.getMinutes())}`
    }

    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`
}

export function isRoomConversation(conv: Pick<Conversation, 'id' | 'type'>): boolean {
    return conv.type === 'room' || conv.id.startsWith('1-')
}

export function isDirectConversation(conv: Pick<Conversation, 'id' | 'type'>): boolean {
    return conv.type === 'direct' || conv.id.startsWith('0-')
}
// Luôn trả về hh:pp cho bong bóng chat
export function formatClock(actionTime: string) {
    if (!actionTime) return ''
    const ts = Date.parse(actionTime.replace(' ', 'T'))
    if (Number.isNaN(ts)) return actionTime

    const d = new Date(ts + SERVER_OFFSET_MS)
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`
}

//thanh ngang phân cách ngày
export function formatDateDivider(actionTime: string) {
    if (!actionTime) return ''
    const ts = Date.parse(actionTime.replace(' ', 'T'))
    if (Number.isNaN(ts)) return ''

    const d = new Date(ts + SERVER_OFFSET_MS)
    const now = new Date()

    const startOfMsg = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
    const diffDays = Math.round((startOfToday - startOfMsg) / (24 * 60 * 60 * 1000))

    if (diffDays === 0) return 'Hôm nay'
    if (diffDays === 1) return 'Hôm qua'
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`
}