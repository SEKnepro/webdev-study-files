import { FormField } from "../FormField";
import { FormEventHandler, useState } from "react";
import { Button } from "../Button";
import "./RegisterForm.css";
import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../../api/User";
import { queryClient } from "../../api/queryClient";

export const RegisterForm = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const registerMutation = useMutation(
      {
        mutationFn: () => registerUser(username, password)
      },
      queryClient
    );

    const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();
        // Логика обработки формы
        registerMutation.mutate();
    };

    return (
      <form className="register-form" onSubmit={handleSubmit}>
        <FormField label="Имя">
          <input
              type="text"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
          />
          </FormField>
          <FormField label="Email">
          <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
          />
          </FormField>
          <FormField label="Пароль">
          <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
          />
          </FormField>

          {registerMutation.error && <span>{registerMutation.error.message}</span>}
          <Button type="submit" title="Зарегистрироваться" isLoading={registerMutation.isPending}>Зарегистрироваться</Button>
      </form>
  );
  } 
