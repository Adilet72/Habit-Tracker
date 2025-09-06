import React from "react"
import HabitCard from "./HabitCard"

// Функция генерирует ключи дат за последние 7 дней
function getWeekKeys() {
    const keys = []
    const now = new Date()
    for (let i = 6; i >= 0; i--) {
        const d = new Date(now)
        d.setDate(now.getDate() - i)
        const y = d.getFullYear()
        const m = String(d.getMonth() + 1).padStart(2, "0")
        const day = String(d.getDate()).padStart(2, "0")
        keys.push({
            key: `${y}-${m}-${day}`,
            label: d.toLocaleDateString("ru-RU", { weekday: "short", day: "numeric" }),
        })
    }
    return keys
}

export default function HabitList({ habits, onToggle, onRemove }) {
    const week = getWeekKeys()

    if (!habits.length)
        return <p className="empty">Нет привычек. Добавь первую!</p>

    return (
        <div className="habit-list">
            {habits.map((h) => (
                <HabitCard
                    key={h.id}
                    habit={h}
                    week={week}
                    onToggle={onToggle}
                    onRemove={onRemove}
                />
            ))}
        </div>
    )
}
