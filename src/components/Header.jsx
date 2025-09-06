import React from "react"

export default function Header({ onAdd }) {
    return (
        <header className="header">
            <div>
                <h1>Habit Tracker</h1>
                <p className="subtitle">Отмечай свои привычки каждый день</p>
            </div>
            <button className="btn" onClick={onAdd}>
                Добавить привычку
            </button>
        </header>
    )
}
