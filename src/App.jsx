import AppRoute from "./Routes/AppRoute";
import ThemeProvider from "./Contexts/ThemeContext";
function App() {
  return (
    <ThemeProvider>
      <AppRoute />
    </ThemeProvider>
  );
}

export default App;

