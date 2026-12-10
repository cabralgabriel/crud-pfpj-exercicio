import React from "react";
import {
  Form,
  Input,
  Select,
  DatePicker
} from "antd";

export default function PJForm() {

  const estados = [
    "AC","AL","AP","AM","BA","CE","DF",
    "ES","GO","MA","MT","MS","MG","PA",
    "PB","PR","PE","PI","RJ","RN","RS",
    "RO","RR","SC","SP","SE","TO"
  ];

  return (
    <>

      <h3 style={{ marginTop: 20 }}>
        Dados da Pessoa Jurídica
      </h3>

      <Form.Item
        label="Razão Social"
        name="razaoSocial"
        rules={[
          {
            required: true,
            message: "Informe a razão social!"
          }
        ]}
      >
        <Input placeholder="Razão social da empresa" />
      </Form.Item>

      <h4>Inscrição Estadual (IE)</h4>

      <Form.Item
        label="Número da IE"
        name={["ie", "numero"]}
        rules={[{ required: false }]}
      >
        <Input
          placeholder={
            "Informe o número da IE (se aplicável)"
          }
        />
      </Form.Item>

      <Form.Item
        label="Estado da IE"
        name={["ie", "estado"]}
      >
        <Select
          placeholder="Selecione o estado"
          allowClear
          options={
            estados.map((uf) => ({
              label: uf,
              value: uf
            }))
          }
        />
      </Form.Item>

      <Form.Item
        label="Data de Registro da IE"
        name={["ie", "dataRegistro"]}
      >
        <DatePicker
          style={{ width: "100%" }}
          format="YYYY-MM-DD"
          allowClear
          placeholder={
            "Selecione a data de registro"
          }
        />
      </Form.Item>

    </>
  );
}