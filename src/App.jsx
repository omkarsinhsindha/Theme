import { useReducer } from "react"

const initialState = { theme: "light" }

function reducer(state, action) {
  if (action.type === "TOGGLE_THEME") {
    return { theme: state.theme === "light" ? "dark" : "light" }
  }
  return state
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState)

  const isDark = state.theme === "dark"

  return (
    <div style={{
      height: "100vh",
      backgroundColor: isDark ? "#000000" : "#ffffff",
      color: isDark ? "#ffffff" : "#000000",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      padding: "20px",
      textAlign: "center"
    }}>
      
      <h1 style={{ color: isDark ? "#ffffff" : "#000000" }}>
        {isDark ? "Dark Mode" : "Light Mode"}
      </h1>

      <p style={{
        maxWidth: "500px",
        marginTop: "10px",
        color: isDark ? "#dddddd" : "#333333"
      }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </p>

      <button
        onClick={() => dispatch({ type: "TOGGLE_THEME" })}
        style={{
          padding: "10px 20px",
          marginTop: "20px",
          backgroundColor: isDark ? "#ffffff" : "#000000",
          color: isDark ? "#000000" : "#ffffff",
          border: "none"
        }}
      >
        Toggle Theme
      </button>

    </div>
  )
}

export default App