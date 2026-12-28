import "./App.css";
//import { Button, ChildrenButton } from "./components/Button/Button";
import { Button, ColorRed } from "./components/Button/Button";
// import { useFetch } from "./hooks";
// const url = "https://api.example.com/data";

function App() {
  //   interface Data {
  //   name: string;
  //   lastName: string;
  //   age: number;
  // }
  // const { data, error, loading } = useFetch<Data>(url);

  // if (loading) {
  //   return <div>Cargando...</div>;
  // }

  // if (error) {
  //   return <div>Hay un error: {error.message}</div>;
  // }
  // se utiliza para liberar memoria
  //return <div>{"JSON.stringify(data)"} </div>;

  const handleClick = () => {
    console.log("click");
  };
  // return (
  //   <Button parentMethod={handleClick}>
  //     <ChildrenButton>
  //       <div>MY LABEL</div>
  //     </ChildrenButton>
  //   </Button>
  // );
  return (
    <Button parentMethod={handleClick}>
      <ColorRed>
        <div>MY LABEL</div>
      </ColorRed>
    </Button>
  );
}

export default App;
