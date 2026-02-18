import "./App.css";
import { useState, useEffect, useReducer } from "react";

// Props
// Task 1

function User(props) {
  return <h2>Func with props: "{props.name}"</h2>;
}

// Task 2

function Product({ title, price }) {
  return (
    <h2>
      Func with destructuring: product: "{title}" and price: "{price} UA"
    </h2>
  );
}

// Events
// Task 1

function testHandleClick() {
  console.log("Button pressed");
  alert("Button pressed");
}

// Task 2

function TextInput() {
  const [text, setText] = useState("");
  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div className="input_group">
      <input
        className="input"
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Text please"
      />
      <div className="info_group">
        <p className="output_item">
          Your text: <span className="output_span">{text}</span>
        </p>
      </div>
    </div>
  );
}

// Task 3

function RegistrationForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.username.length < 3) {
      console.log("Name must be longer than 3 letters");
      return;
    }

    console.log("Data ready to send:", formData);
    setFormData({
      username: "",
      email: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="input_group">
      <h2>Registration</h2>

      <input
        className="input"
        type="text"
        name="username"
        placeholder="Name"
        value={formData.username}
        onChange={handleChange}
      />

      <input
        className="input"
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <button type="submit" className="btn add_btn">
        Send
      </button>
    </form>
  );
}

// Task 4

function DeleteSomeThingById(id) {
  console.log(`Delete element with ID: ${id}`);
}

// Task 5

function MouseEvents() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`card ${isHovered ? "alert" : "success"}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h3>{isHovered ? "In" : "Out"}</h3>
      <p>Статус: {isHovered ? "🔥 alert" : "❄️ success"}</p>
    </div>
  );
}

// Task 6

function ClickEvents() {
  const [text, setText] = useState("Defoult text");

  function handleClick() {
    const nextText = "New text";
    setText(nextText);

    if (nextText === "New text") {
      setTimeout(() => {
        setText("Default text");
      }, 1000);
    }
  }

  return (
    <div className="info_group">
      <button className="btn add_btn" onClick={handleClick}>
        Press
      </button>
      <p>{text}</p>
    </div>
  );
}

// Task 7, 8

function KeyboardInput({ onKeyAction }) {
  return (
    <input
      type="text"
      placeholder="Press any key"
      onKeyDown={(e) => onKeyAction(e)}
      className="input"
      value={""}
    />
  );
}

function ParentComponent() {
  const [status, setStatus] = useState("Waiting...");

  const handleKeyboard = (event) => {
    setStatus(`You pressed: ${event.key}`);
  };

  return (
    <div className="input_group">
      <h3>
        <span>{status}</span>
      </h3>

      <KeyboardInput onKeyAction={handleKeyboard} />
    </div>
  );
}

// Task 10

// Різниця між onClick={handleClick} та onClick={() => handleClick()} в тому, що:
// onClick={handleClick} — передача посилання на функцію (економніше для пам'яті).
// onClick={() => handleClick(id)} — створення анонімної функції-обгортки,
// що дозволяє передати аргументи в обробник під час кліку.

// Keys
// Task 1

const randomArr = [
  "car",
  "animal",
  "plane",
  "idol",
  "man",
  "book",
  "coffe",
  "tea",
];

function RandomArr() {
  return (
    <ul className="ul_list">
      {randomArr.map((item) => (
        <li className="list_num">{item}</li>
      ))}
    </ul>
  );
}

// Task 2, 4, 5

const randomArrWithId = [
  { id: 1, data: "car" },
  { id: 2, data: "animal" },
  { id: 3, data: "plane" },
  { id: 4, data: "idol" },
  { id: 5, data: "man" },
  { id: 6, data: "book" },
  { id: 7, data: "coffe" },
  { id: 8, data: "tea" },
];

function RandomArrWithId() {
  const [list, setList] = useState(randomArrWithId);

  const deleteById = (id) => {
    const newList = list.filter((item) => item.id !== id);
    setList(newList);
  };

  const handleSort = () => {
    const sorted = [...list].sort((a, b) => {
      return a.data.localeCompare(b.data);
    });
    setList(sorted);
  };

  return (
    <ul className="ul_list">
      {list.map((item) => (
        <li className="list_item" key={item.id}>
          {item.data}
          <button
            className="btn delete_btn"
            onClick={() => deleteById(item.id)}
          >
            Delete
          </button>
        </li>
      ))}
      <button className="btn delete_btn" onClick={handleSort}>
        Sort
      </button>
    </ul>
  );
}

// Key працює коректно, якщо він унікальний та стабільний (id).
// Це дозволяє React точно видалити потрібний вузол з DOM,
// не зачіпаючи стан інших елементів списку.
// _______________

// Під час ререндеру React порівнює ключі (Reconciliation).
// Якщо ключі збігаються, він просто переміщує існуючі DOM-елементи
// замість їх перестворення, що зберігає продуктивність та внутрішній стан (state).
// _______________

// Task 3 + React Events 9

function RandomArrWithIndex() {
  const [list, setList] = useState(randomArr);

  const deleteByIndex = (indexToDelete) => {
    const filteredItems = list.filter((_, index) => index !== indexToDelete);
    setList(filteredItems);
  };

  const handleSort = () => {
    const sorted = [...list].sort();
    setList(sorted);
  };

  return (
    <ul className="ul_list">
      {list.map((item, index) => (
        <li className="list_item" key={index}>
          {item}{" "}
          <button
            className="btn delete_btn"
            onClick={() => deleteByIndex(index)}
          >
            Delete
          </button>
        </li>
      ))}
      <button className="btn delete_btn" onClick={handleSort}>
        Sort
      </button>
    </ul>
  );
}

// Це "крайній захід", бо якщо список буде сортуватися або фільтруватися,
// видалення за індексом може призвести до того, що видалиться не той рядок
// Використання index як key допустиме лише якщо:
// 1. Список статичний (не змінюється, не сортується, не фільтрується).
// 2. Елементи не мають унікальних ID.
// 3. Елементи списку не містять власних state або input-полів.
// _______________

// Events
// Task 1, 2, 3, 6, 12

function Counter() {
  const [count, setCount] = useState(0);

  function handleClickPlus() {
    setCount((prevCount) => prevCount + 1);
  }

  function handleClickMinus() {
    setCount((prevCount) => prevCount - 1);
  }

  function handleClicReset() {
    setCount(0);
  }

  useEffect(() => {
    console.log(`Click counter: ${count}`);
  }, [count]);

  return (
    <div className="info_group ">
      <p>Лічильник: {count}</p>
      <div>
        <button className="btn count_btn" onClick={handleClickPlus}>
          +
        </button>
        <button className="btn count_btn" onClick={handleClickMinus}>
          -
        </button>
      </div>
      <button className="btn add_btn" onClick={handleClicReset}>
        Reset
      </button>
    </div>
  );
}

// Task 4

function DoubleState() {
  const [text, setText] = useState();
  const [number, setNumber] = useState();

  function handleChangeText(event) {
    setText(event.target.value);
  }

  function handleChangeNumber(event) {
    setNumber(Number(event.target.value));
  }

  function handleCleanup() {
    setText("");
    setNumber("");
  }

  return (
    <section>
      <div className="input_group">
        <input
          className="input"
          type="text"
          name="text"
          placeholder="Text"
          value={text}
          onChange={handleChangeText}
        />
        <input
          className="input"
          type="number"
          name="number"
          placeholder="Number"
          value={number}
          onChange={handleChangeNumber}
        />
      </div>
      <div className="info_group">
        <p className="output_item">
          Your text: <span className="output_span">{text}</span>
        </p>
        <p className="output_item">
          Your number: <span className="output_span">{number}</span>
        </p>
        <button className="btn add_btn" onClick={handleCleanup}>
          Reset
        </button>
      </div>
    </section>
  );
}

// Task 5, 7, 8, 9, 10, 11

function TimerComponent() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  // useEffect(() => {

  //   const intervalId = setInterval(() => {
  //     setSeconds((prev) => prev + 1);

  //   }, 1000);

  //   return () => {
  //     clearInterval(intervalId);
  //   };
  // }, []);

  useEffect(() => {
    let intervalId;

    if (isActive) {
      intervalId = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isActive]);

  return (
    <div className="info_group">
      <p>Seconds: {seconds}</p>

      <div>
        <button
          className="btn add_btn"
          onClick={() => setIsActive(true)}
          disabled={isActive}
        >
          Start
        </button>

        <button
          className="btn add_btn"
          onClick={() => setIsActive(false)}
          disabled={!isActive}
        >
          Stop
        </button>

        <button
          className="btn add_btn"
          onClick={() => {
            setIsActive(false);
            setSeconds(0);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

// Task 13, 14, 15. 16

function ApiComponent() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");

  const fetchData = async () => {
    try {
      setError(null);
      setIsLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5",
      );

      if (!response.ok) {
        throw new Error("Data loading error");
      }

      const result = await response.json();

      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isLoading) {
      setStatusMessage("Loading...");
    } else if (data.length > 0) {
      setStatusMessage(`Received ${data.length} posts`);
    } else {
      setStatusMessage("Click the button to load posts");
    }
  }, [data, isLoading]);

  return (
    <div className="info_group">
      <button className="btn add_btn" onClick={fetchData} disabled={isLoading}>
        Load posts
      </button>

      <p className="output_item">{statusMessage}</p>

      {error && <p className="error">Error: {error}</p>}

      <ul className="ul_list">
        {data.map((post) => (
          <li className="list_item" key={post.id}>
            {post.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Task 17

function counterReducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      throw new Error("Some error");
  }
}

function CounterWithReducer() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  return (
    <div className="info_group">
      <p>Лічильник: {state.count}</p>
      <div>
        <button
          className="btn count_btn"
          onClick={() => dispatch({ type: "increment" })}
        >
          +
        </button>
        <button
          className="btn count_btn"
          onClick={() => dispatch({ type: "decrement" })}
        >
          -
        </button>
      </div>
      <button
        className="btn add_btn"
        onClick={() => dispatch({ type: "reset" })}
      >
        Reset
      </button>
    </div>
  );
}

// Task 18, 19, 20

const initialState = {
  username: "",
  email: "",
  password: "",
};

function formReducer(state, action) {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

function ReducerRegistrationForm() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const [message, setMessage] = useState("Waiting...");
  const [message2, setMessage2] = useState("Waiting...");

  const handleChange = (e) => {
    dispatch({
      type: "SET_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (state.username && state.email && state.password) {
      setMessage("Success! Data sent.");

      dispatch({ type: "RESET" });
    } else {
      setMessage("Please fill in all fields!");
    }
  };

  useEffect(() => {
    if (state.username || state.email || state.password) {
      localStorage.setItem("registrationFormData", JSON.stringify(state));
      setMessage2("Data saved in LocalStorage");
    }
  }, [state]);

  return (
    <form className="input_group" onSubmit={handleSubmit}>
      <p className="output_item">{message}</p>
      <p className="output_item">{message2}</p>
      <input
        className="input"
        name="username"
        type="text"
        value={state.username}
        onChange={handleChange}
        placeholder="Name"
      />
      <input
        className="input"
        name="email"
        type="email"
        value={state.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <input
        className="input"
        name="password"
        type="password"
        value={state.password}
        onChange={handleChange}
        placeholder="Password"
      />

      <button type="submit" className="btn add_btn">
        Submit
      </button>
    </form>
  );
}

// Task 21, 22, 24

// function useFetch(url) {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch(url)
//       .then((res) => res.json())
//       .then((json) => {
//         setData(json);
//         setLoading(false);
//       });
//   }, [url]);

//   return { data, loading };
// }

// Task 23
// Debounce зменшує кількість запитів до API, запускаючи ефект лише після паузи у введенні.

// useEffect(() => {
//   const handler = setTimeout(() => {
//     setDebouncedValue(searchTerm);
//   }, 500);

//   return () => clearTimeout(handler);
// }, [searchTerm]);

// Task 25, 26
// useMemo та useCallback запобігають зайвим обчисленням та ререндерам дочірніх компонентів.

// const expensiveResult = useMemo(() => {
//   return data.filter((item) => item.id > 100).length;
// }, [data]);

// const handleDelete = useCallback((id) => {
//   setData((prev) => prev.filter((item) => item.id !== id));
// }, []);

// Task 27

// Контрольований

/* <input value={name} onChange={(e) => setName(e.target.value)} /> */

// Неконтрольований
// const inputRef = useRef();
// <input ref={inputRef} />

// Task 28
// Зайві ререндери часто виникають через зміну посилань на об'єкти або функції, які передаються як props.

// Task 29

// function complexReducer(state, action) {
//   switch (action.type) {
//     case "ADD_ITEM":
//       return {
//         ...state,
//         items: [...state.items, action.payload],
//         count: state.count + 1,
//       };
//     case "TOGGLE_THEME":
//       return { ...state, theme: state.theme === "light" ? "dark" : "light" };
//     default:
//       return state;
//   }
// }

// Task 30

// Головні правила:
// 1.Тільки на верхньому рівні: Не можна викликати хуки всередині if, for або вкладених функцій.
// Порядок виклику хуків має бути однаковим при кожному рендері.
// 2.Тільки в React функціях: Хуки працюють лише у функціональних компонентах або кастомних хуках.

// Типові помилки:
// 1.Забутий масив залежностей у useEffect (призводить до нескінченних циклів).
// 2.Мутація стану напряму замість використання функцій оновлення.
// 3.Використання застарілих замикань (stale closures), коли useEffect посилається на старі значення змінних.

function App() {
  return (
    <main className="App">
      <h1>React Props</h1>
      <h2>Task 1</h2>
      <User name="Viktor" />
      <h2>Task 2</h2>
      <Product title="Some product" price={500} />

      <h2 className="h1">React Events</h2>
      <h2>Task 1</h2>
      <button className="btn add_btn" onClick={testHandleClick}>
        Press me
      </button>
      <h2>Task 2</h2>
      <TextInput />
      <h2>Task 3</h2>
      <RegistrationForm />
      <h2>Task 4</h2>
      <button className="btn add_btn" onClick={() => DeleteSomeThingById(1)}>
        Delete element №1
      </button>
      <h2>Task 5</h2>
      <MouseEvents />
      <h2>Task 6</h2>
      <ClickEvents />
      <h2>Task 7, 8</h2>
      <ParentComponent />

      <h2 className="h1">React Keys</h2>
      <h2>Task 1</h2>
      <RandomArr />
      <h2>Task 2, 4, 5</h2>
      <RandomArrWithId />
      <h2>Task 3 + React Events 9</h2>
      <RandomArrWithIndex />

      <h2 className="h1">React Hooks</h2>
      <h2>Task 1, 2, 3, 6</h2>
      <Counter />
      <h2>Task 4</h2>
      <DoubleState />
      <h2>Task 5, 7, 8, 9, 10, 11</h2>
      <TimerComponent />
      <h2>Task 13, 14, 15. 16</h2>
      <ApiComponent />
      <h2>Task 17</h2>
      <CounterWithReducer />
      <h2>Task 18, 19, 20</h2>
      <ReducerRegistrationForm />
    </main>
  );
}

export default App;
