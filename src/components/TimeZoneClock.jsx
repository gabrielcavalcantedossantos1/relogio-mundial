import { useEffect, useState } from 'react'

const TimeZoneClock = ({ timeZone, label }) => {
  const [time, setTime] = useState('')

  useEffect(() => {
    const intervalId = setInterval(() => {
      const date = new Date()

      const options = {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      }

      setTime(date.toLocaleTimeString("pt-BR", options))
    }, 1000)

    return () => clearInterval(intervalId)
  }, [timeZone])

  return (
    <div className='timeZone'>
      <h2>{label}</h2>
      <h3>{time}</h3>
    </div>
  )
}

export default TimeZoneClock
