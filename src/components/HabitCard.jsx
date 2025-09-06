import React from "react"

export default function HabitCard({ habit, week, onToggle, onRemove }) {
    return (
        <div className="card">
            <div className="card-head">
                <h3 className="habit-title">{habit.title}</h3>
                <button className="btn small" onClick={() => onRemove(habit.id)}>
                    Удалить
                </button>
            </div>

            <div className="week-grid">
                {week.map((d) => {
                    const done = !!habit.records[d.key]
                    return (
                        <button
                            key={d.key}
                            className={`day ${done ? "done" : ""}`}
                            onClick={() => onToggle(habit.id, d.key)}
                            title={d.key}
                        >
                            <div className="day-label">{d.label.replace(".", "")}</div>
                            <div className="dot">{done ? "✓" : ""}</div>
                        </button>
                    )
                })}
            </div>

            <div className="card-footer">
                <small>
                    Прогресс за неделю:{" "}
                    {Math.round(
                        (Object.keys(habit.records).filter(
                            (k) => week.map((w) => w.key).includes(k) && habit.records[k]
                        ).length /
                            7) *
                        100
                    )}
                    %
                </small>
            </div>
        </div>
    )
}
