import * as React from 'react';

export const EmailTemplate = ({
  name,
  email,
  phone,
}: {
  name: string;
  email: string;
  phone: string;
}) => (
  <div>
    <h1>O usuário abaixo fez um cálculo de espaço no site:</h1>
    <p><strong>Nome:</strong> {name}</p>
    <p><strong>Email:</strong> {email}</p>
    <p><strong>Telefone:</strong> {phone}</p>
  </div>
);
