import { useState, useEffect } from "react";
import "./App.css";

const DataList = [
  {
    type: "Fruit",
    name: "Apple",
  },
  {
    type: "Vegetable",
    name: "Broccoli",
  },
  {
    type: "Vegetable",
    name: "Mushroom",
  },
  {
    type: "Fruit",
    name: "Banana",
  },
  {
    type: "Vegetable",
    name: "Tomato",
  },
  {
    type: "Fruit",
    name: "Orange",
  },
  {
    type: "Fruit",
    name: "Mango",
  },
  {
    type: "Fruit",
    name: "Pineapple",
  },
  {
    type: "Vegetable",
    name: "Cucumber",
  },
  {
    type: "Fruit",
    name: "Watermelon",
  },
  {
    type: "Vegetable",
    name: "Carrot",
  },
];

function App() {
  const [MainList, setMainList] = useState(DataList);
  const [fruits, setFruits] = useState([]);
  const [vegetables, setVegetables] = useState([]);

  const moveListType = (item) => {
    const updateMainList = MainList.filter((list) => list.name !== item.name); //ถังเก็บข้อมูลใหม่
    setMainList(updateMainList);
    // console.log(MainList);

    if (item.type === "Fruit") {
      setFruits([...fruits, item]);
    } else {
      setVegetables([...vegetables, item]);
    }
  };
  return (
    <>
      <div className="flex w-screen h-screen p-4 gap-4">
        <div className="flex-1 border">
          <h2 className="text-xl font-bold mb-4 text-center">List</h2>
          <div className="flex flex-col gap-2">
            {MainList.map((item, index) => (
              <button
                key={index}
                className="border py-4 rounded hover:bg-gray-100"
                onClick={() => moveListType(item)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 border gap-4">
          {" "}
          <h2 className="text-xl font-bold mb-4 text-center">Fruit</h2>
          {fruits.map((item, index) => (
            <button key={index} className="border w-full py-4 mb-2">
              {item.name}
            </button>
          ))}
        </div>
        <div className="flex-1 border">
          {" "}
          <h2 className="text-xl font-bold mb-4 text-center">Vegetable</h2>
          {vegetables.map((item, index) => (
            <button key={index} className="border mb-2 w-full py-4">
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
