import { api } from './api/api'
import s from './App.module.css'
import { useEffect, useState } from 'react'
import logo from '/Rick-And-Morty-Logo.png'

function App() {
  const [data, setData] = useState([])
  const [seartchPage, setSeartchPage] = useState(1)
  const [seartchName, setSeartchName] = useState("")
  const [erro, setErro] = useState(false)

  useEffect(() => {
    api.get(`/character/?page=${seartchPage}$name=${seartchName}`).then((res) => {
      setData(res.data.results)
    }).catch((er) => {
      setErro(true)
      console.error(er)
    })
  }, [seartchPage])

  return (
    <main>
      <img className={s.logo} src={logo} alt="Logo RM" />
      <div>
        <input type="number" value={seartchPage} onChange={(e) => setSeartchPage(e.target.value)} placeholder='1/42'/>
        <input type="text" value={seartchName} onChange={(e) => setSeartchName(e.target.value)} placeholder='Digite um nome'/>
      </div>
      {erro ? <h1>Não foi possível localizar o personagem</h1>:
      <div className={s.wrapCards}>
        {data.map((item, index) => {
          return(
            <div key={index}>
            <Card image={item.image} name={item.name} status={item.status} gender={item.gender} species={item.species}/>
            </div>
          )
        })}
      </div>}
    </main>
  )
}

export default App
