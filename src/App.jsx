import { useState } from 'react'
import TimeZoneClock from './components/TimeZoneClock'

const fusosHorarios = [
  { label: "🇬🇧 Londres (GMT)", value: "Europe/London" },
  { label: "🇩🇪 Berlim (CET)", value: "Europe/Berlin" },
  { label: "🇺🇸 Nova York (EST)", value: "America/New_York" },
  { label: "🇺🇸 Los Angeles (PST)", value: "America/Los_Angeles" },
  { label: "🇲🇽 Cidade do México (CST)", value: "America/Mexico_City" },
  { label: "🇯🇵 Tóquio (JST)", value: "Asia/Tokyo" }
]

const App = () => {
  const fusoLocal = Intl.DateTimeFormat().resolvedOptions().timeZone

  const fusoLocalObj = {
    label: "📍 Seu horário local",
    value: fusoLocal
  }

  const [fusosSelecionados, setFusosSelecionados] = useState([
    fusoLocalObj
  ])

  const adicionarFusoHorario = (e) => {
    const valueSelecionado = e.target.value
    const fusoEncontrado = fusosHorarios.find(
      (fuso) => fuso.value === valueSelecionado
    )

    if (
      fusoEncontrado &&
      !fusosSelecionados.some(f => f.value === valueSelecionado)
    ) {
      setFusosSelecionados([...fusosSelecionados, fusoEncontrado])
    }
  }

  return (
    <div>
      <h1>🌍 Relógio Mundial</h1>

      <select onChange={adicionarFusoHorario} defaultValue="">
        <option value="" disabled>
          ➕ Adicionar um fuso horário
        </option>

        {fusosHorarios.map((fuso) => (
          <option key={fuso.value} value={fuso.value}>
            {fuso.label}
          </option>
        ))}
      </select>

      <div>
        {fusosSelecionados.map((fuso) => (
          <TimeZoneClock
            key={fuso.value}
            timeZone={fuso.value}
            label={fuso.label}
          />
        ))}
      </div>
    </div>
  )
}

export default App
