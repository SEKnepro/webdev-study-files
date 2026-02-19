import { Space } from "antd";
import Api from "../../api/api";
import { Todos } from "../../models";
import Todo from "../Todo/Todo";

const getData = async (): Promise<Todos> => {
  return await Api.getTodos();
};

const TodosList = async () => {
  const data = await getData();

  return (
    <Space direction="vertical" size="middle" style={{ display: "flex" }}>
      {Array.isArray(data) ? (
        data.map((todo) => <Todo todo={todo} key={todo.id} />)
      ) : (
        <div>Ошибка</div>
      )}
    </Space>
  );
};

export default TodosList;