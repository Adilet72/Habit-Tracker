import React, { useState } from "react"

export default function AddHabitModal({ onClose, onSave }) {
    const [title, setTitle] = useState("")

    function handleSubmit(e) {
        e.preventDefault()
        if (!title.trim()) return
        onSave(title)
        setTitle("")
    }

    return (
        <div className="modal-backdrop" onMouseDown={onClose}>
            <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
                <h2>Добавить привычку</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Например: Читать 30 минут"
                    />
                    <div className="modal-actions">
                        <button
                            type="button"
                            className="btn ghost"
                            onClick={onClose}
                        >
                            Отмена
                        </button>
                        <button className="btn" type="submit">
                            Сохранить
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
