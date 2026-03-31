import { Switch, Route, Router as WouterRouter } from "wouter";
import { ThemeProvider } from "@/hooks/use-theme";
import Home from "@/pages/Home";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="sachin-portfolio-theme">
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Switch>
          <Route path="/" component={Home} />
        </Switch>
      </WouterRouter>
    </ThemeProvider>
  );
}

export default App;