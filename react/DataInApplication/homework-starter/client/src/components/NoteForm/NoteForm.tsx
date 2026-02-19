import {FC, FormEventHandler, useState} from "react";

import { FormField } from "../FormField";
import { Button } from "../Button";
import "./NoteForm.css";
import { useMutation } from "@tanstack/react-query";
import { createPost } from "../../api/note";
import { queryClient } from "../../api/queryClient";

export interface IPostFormProps {}

export const NoteForm: FC<IPostFormProps> = () => {
const [text, setText] = useState("");

const createNoteMutation = useMutation({
  mutationFn: () => createPost(text),
},
queryClient)

const handleSubmit: FormEventHandler<HTMLFormElement> = (event) => {
  event.preventDefault();

  createNoteMutation.mutate();
};

  return (
    <form className="note-form">
      <FormField label="Заголовок">
        <input type="text" />
      </FormField>
      <FormField label="Текст">
        <textarea />
      </FormField>
      <Button type="submit" isLoading={createNoteMutation.isPending}>Сохранить</Button>
    </form>
  );
};
