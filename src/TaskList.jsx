import { Component } from "react";

export class TaskList extends Component {
  state = {
    tasks: [
      { id: 1, text: "Вивчити JavaScript" },
      { id: 2, text: "Виконати домашнє завдання" },
      { id: 3, text: "Повторити масиви та об'єкти" },
    ],
  };

  render() {
    return (
      <div
        style={{
          maxWidth: "450px",
          margin: "40px auto",
          padding: "20px",
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          fontFamily: "Arial",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#333",
          }}
        >
          My Tasks
        </h2>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
          }}
        >
          {this.state.tasks.map((item) => {
            return (
              <li
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px",
                  marginBottom: "10px",
                  backgroundColor: "#f4f4f4",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                }}
              >
                <h3
                  style={{
                    fontSize: "15px",
                    color: "#333",
                    margin: 0,
                  }}
                >
                  {item.text}
                </h3>

                <button
                  onClick={() => {
                    const tasks = [...this.state.tasks];
                    const index = tasks.findIndex(
                      (task) => task.id === item.id,
                    );

                    tasks.splice(index, 1);
                    this.setState({ tasks });
                  }}
                  style={{
                    backgroundColor: "#e74c3c",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
}
