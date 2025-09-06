import React, { useEffect, useState } from "react"
import Header from "./components/Header"
import HabitList from "./components/HabitList"
import AddHabitModal from "./components/AddHabitModal"

const STORAGE_KEY = "habit-tracker-v1"

export default function App() {
  const [habits, setHabits] = useState([])
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) setHabits(JSON.parse(raw))
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
  }, [habits])

  function addHabit(title) {
    const newHabit = {
      id: Date.now().toString(),
      title,
      records: {}
    }
    setHabits(prev => [newHabit, ...prev])
  }

  function removeHabit(id) {
    setHabits(prev => prev.filter(h => h.id !== id))
  }

  function toggleRecord(habitId, dateKey) {
    setHabits(prev =>
      prev.map(h =>
        h.id === habitId
          ? {
            ...h,
            records: {
              ...h.records,
              [dateKey]: !h.records[dateKey]
            }
          }
          : h
      )
    )
  }

  return (
    <div className="container">
      <Header onAdd={() => setShowModal(true)} />
      <HabitList habits={habits} onToggle={toggleRecord} onRemove={removeHabit} />
      {showModal && (
        <AddHabitModal
          onClose={() => setShowModal(false)}
          onSave={title => {
            addHabit(title)
            setShowModal(false)
          }}
        />
      )}
      <footer className="footer">LocalStorage Habit Tracker</footer>
    </div>
  )
}
