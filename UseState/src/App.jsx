import { useState } from 'react'
import Boton from './components/Boton'
import InputText from './components/InputText'
import './App.css'
7
function App() {

  const [numero1, setNumero1] = useState(0);
  const [numero2, setNumero2] = useState(0);
  const [resultado, setResultado] = useState(0);
  const [resultadoRes, setResultadoRes] = useState(0);
  const [resultadoMulti, setResultadoMulti] = useState(0);
  const [resultadoDiv, setResultadoDiv] = useState(0);

  const sumar = () => {
    if (numero1 < 0 || numero2 < 0){
      alert("ingrese solo numeros positivos");
      return;
    }
    else{
      setNumero1(0);
      setNumero2(0);
    }
    let sumatoria = numero1 + numero2;
    setResultado(sumatoria);
  }

  const restar = () => {
    if (numero1 < 0 || numero2 < 0){
      alert("ingrese solo numeros positivos");
      return;
    }
    else{
      setNumero1(0);
      setNumero2(0);
    }
    let restatoriaxd = numero1 - numero2;
    setResultadoRes(restatoriaxd);
  }

  const multiplicar = () => {
    if (numero1 < 0 || numero2 < 0){
      alert("ingrese solo numeros positivos");
      return;
    }
    else{
      setNumero1(0);
      setNumero2(0);
    }
    let Multipliacación = numero1 * numero2;
    setResultadoMulti(Multipliacación);
  }

  const division = () => {
    if (numero1 < 0 || numero2 < 0){
      alert("ingrese solo numeros positivos");
      return;
    }
    else{
      setNumero1(0);
      setNumero2(0);
    }
    let dividisacionxd = numero1 / numero2;
    setResultadoDiv(dividisacionxd);
  }

  //TODO LIST
  const [tarea, setTarea] = useState("");
  const [tareas, setTareas] = useState([]);

  // Función para agregar tarea
  const agregarTarea = () => {
    if (tarea.trim() !== "") {
      setTareas([...tareas, tarea]);
      setTarea("");
    }
  }

  const eliminarTarea = (indiceAEliminar) => {
    const nuevasTareas = tareas.filter((_, index) => index !== indiceAEliminar);
    setTareas(nuevasTareas);
  };
  

  return (
    <>
    <h1>Ejemplo de uso del Hook UseState</h1>

    <InputText
    label="Ingrese numero 1"
    placeholder="Ingrese numero 1"
    value={numero1}
    onChange={(e) => setNumero1(Number(e.target.value))}
    type="number"
    />

    <InputText
    label="Ingrese numero 2"
    placeholder="Ingrese numero 2"
    value={numero2}
    onChange={(e) => setNumero2(Number(e.target.value))}
    type="number"
    />
    <br />
    <Boton label="sumar" color="primary" onClick={sumar}/>
    <br />
    <Boton label="restar" onClick={restar}/>
    <br />
    <Boton label="multiplicar" onClick={multiplicar}/>
    <br />
    <Boton label="dividir" onClick={division}/>
    <br />
    <h2>Resultado Suma: {resultado}</h2>
    <br />
    <h2>Resultado Resta:{resultadoRes} </h2>
    <br />
    <h2>Resultado Multipliacación: {resultadoMulti}</h2>
    <br />
    <h2>Resultado division: {resultadoDiv}</h2>

    <h1>TODO: Administrador de tareas </h1>
    <InputText
        label="Ingrese tarea"
        placeholder="Ingrese tarea"
        value={tarea}
        onChange={(e) => setTarea(e.target.value)}
        type="text"
      />
      <br />
      <Boton label="Agregar tarea"
       onClick={agregarTarea} />
       <br />
       <h2>Lista de tareas</h2>
       <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>{tarea} <Boton label="Eliminar Tarea" color="danger" onClick={() => eliminarTarea(index)}/></li>
        ))}
      </ul>
    </>
  );
}

export default App
