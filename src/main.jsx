import { createRoot } from "react-dom/client";
import Title from "./components/Title";

const el = document.getElementById("root");
const root = createRoot(el);

function Main() {
  return <Title />;
}
root.render(<Main />);
