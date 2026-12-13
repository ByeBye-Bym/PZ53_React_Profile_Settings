import { useState } from "react";
export default function App() {
  const [name, setName] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const [notifications, setNotifications] = useState(false);
  // TODO 1: вычислите displayName, если строка пустая — Гость
  const displayName = name.trim() === "" ? "Гость" : name.trim();
  return (
    <main className="shell">
      <p className="eyebrow">Практическая работа 53</p>
      <h1>Настройки профиля</h1>
      {/* TODO 2: меняйте класс dark по darkMode */}
      <section className={darkMode ? "panel profile dark" : "panel profile"}>
        <h2 style={{ overflowWrap: "anywhere" }}>Здравствуйте, {displayName}!</h2>
        <div className="field">
          <label htmlFor="name">Ваше имя</label>
          {/* TODO 3: реализуйте управляемое поле */}
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Например, Татьяна"
          />
        </div>
        <div className="toolbar">
          {/* TODO 4: реализуйте переключение темы */}
          <button onClick={() => setDarkMode((prev) => !prev)} title="Реальной авторизации нет, это все матрица">
            Сменить тему
          </button>
          {/* TODO 5: реализуйте переключение подробностей и подписи кнопки */}
          <button className="secondary" onClick={() => setShowDetails((prev) => !prev)}>
            {showDetails ? "Скрыть" : "Подробнее"}
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <input
            id="notify"
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
            style={{ width: "auto" }}
          />
          <label htmlFor="notify" className="muted">Получать уведомления</label>
          <span className="muted">{notifications ? "Включены" : "Выключены"}</span>
        </div>

        {/* TODO 6: условно покажите блок с информацией */}
        {showDetails && (
          <div>
            <h3>Дополнительно</h3>
            <p className="muted">Группа: 1ВЕБ9-5</p>
            <p className="muted">Специальность: 09.02.09 Веб-разработка</p>
            <p className="muted">Уведомления: {notifications ? "включены" : "выключены"}</p>
          </div>
        )}
        <p className="muted">Тема: {darkMode ? "тёмная" : "светлая"}</p>
      </section>
    </main>
  );
}
