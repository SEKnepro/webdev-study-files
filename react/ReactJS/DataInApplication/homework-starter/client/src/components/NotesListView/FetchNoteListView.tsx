import { NotesListView } from "./NotesListView";
import { Loader } from "../Loader";
import { getNotes } from "../../api/Notes"; 
import { useEffect, useState } from "react";

interface FetchPostListViewProps {
  userId: string; 
}

export const FetchPostListView = ({ userId }: FetchPostListViewProps) => {
  const [status, setStatus] = useState<"pending" | "success" | "error">("pending");
  const [data, setData] = useState<{ list: any[] } | null>(null);

  useEffect(() => {
    setStatus("pending");
    getNotes({ page: 1, pageSize: 10, searchString: "" })
      .then((response) => {
        setData(response);
        setStatus("success");
      })
      .catch(() => {
        setStatus("error");
      });
  }, []);

  if (status === "pending") {
    return <Loader classList={["default-loader-class"]} />;
  }

  if (status === "success" && data) {
    return <NotesListView noteList={data.list} userId={userId} />;
  }

  if (status === "error") {
    return (
      <div>
        <span>Произошла ошибка</span>
        <button onClick={() => setStatus("pending")}>Повторить запрос</button>
      </div>
    );
  }

  return null;
};
