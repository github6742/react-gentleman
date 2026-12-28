// import { useState } from "react";
// import { useEffect } from "react";
// import { Button } from "./components/Button/Button";
import "./App.css";
import { useFetch } from "./hooks";
const url = "https://api.example.com/data";

function App() {
  // 1 - mount
  // 2 - interaccion ususario, cambio de estado
  // 3 - async / fetch
  // const [count, setCount] = useState(0)
  // const countMore = () => {
  //   setCount((count) => count + 1)
  // }
  // return (
  //   <>
  //   <Button label={`Count is ${count}`} parentMethod={countMore}></Button>
  //   </>
  // )

  // const [data, setData] = useState([]);
  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState("");

  // const consoleLoader = (loadingValue: boolean) => {
  //   setLoading(loadingValue);
  //   console.info(loading);
  // };
  // const fetchData = async () => {
  //   //setLoading(true);
  //   //consoleLoader(true);
  //   try {
  //     const response = await fetch("https://api.example.com/data");
  //     console.log("error-0");
  //     if (!response.ok) {
  //       console.log("error");
  //       throw new Error("Error al obtener los datos");
  //     }
  //     const jsonData = await response.json();
  //     //setData(jsonData);
  //   } catch (err) {
  //     console.log("<" + err + "<");
  //     //setError(err as string);
  //    // setError("errorrrr");
  //     //setLoading(false);
  //  /* } finally {
  //     setLoading(false);
  //     //consoleLoader(false);
  //   }*/
  // };

  // maneja el ciclo de vida de un componente
  // es para sincronizar con  entidades externas--
  // por ejemplo pegarlo con un endpoint
  // operaciones asincronas
  // cuando viene algo de afuera de la aplicacion
  // parametros de afuera
  // useEffect(() => {
  //   // 1 - cuando se monta el componente
  //   // 2 - cada vez que se modifique uno de los valores del state, que esten en el arreglo de dependencia
  //   fetchData();
  // }, []);
  interface Data {
    name: string;
    lastName: string;
    age: number;
  }
  const { data, error, loading } = useFetch<Data>(url);

  if (loading) {
    return <div>Cargando...</div>;
  }

  if (error) {
    return <div>Hay un error: {error.message}</div>;
  }
  // se utiliza para liberar memoria
  return <div>{JSON.stringify(data)} </div>;
}

export default App;
