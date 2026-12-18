
import { Moon, Sun, Monitor, Type } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Settings() {
  const {
    theme,
    setTheme,
    interfaceSize,
    setInterfaceSize,
    sizes,
  } = useTheme();

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <span className="eyebrow">PREFERENCES</span>
          <h1>Settings</h1>
          <p>Customize the appearance of your TaskNest workspace.</p>
        </div>
      </div>

      <section className="settings-section">
        <div className="settings-heading">
          <div className="settings-icon"><Sun size={20} /></div>
          <div>
            <h2>Appearance</h2>
            <p>Choose how TaskNest looks on your device.</p>
          </div>
        </div>

        <div className="settings-options">
          <button
            className={`setting-choice ${theme === "light" ? "selected" : ""}`}
            onClick={() => setTheme("light")}
          >
            <Sun size={22} />
            <span>Light</span>
            <small>Bright workspace</small>
          </button>

          <button
            className={`setting-choice ${theme === "dark" ? "selected" : ""}`}
            onClick={() => setTheme("dark")}
          >
            <Moon size={22} />
            <span>Dark</span>
            <small>Low-light workspace</small>
          </button>
        </div>
      </section>

      <section className="settings-section">
        <div className="settings-heading">
          <div className="settings-icon"><Type size={20} /></div>
          <div>
            <h2>Interface size</h2>
            <p>Adjust the overall text and spacing scale.</p>
          </div>
        </div>

        <div className="size-options">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setInterfaceSize(size)}
              className={`size-choice ${interfaceSize === size ? "selected" : ""}`}
            >
              <span>{size}</span>
              {interfaceSize === size && <small>Selected</small>}
            </button>
          ))}
        </div>
      </section>

    </div>
  );
}
