import React from "react";
import styled from "styled-components";

// Створюємо стилізовані компоненти замість звичайних HTML-тегів
const CardWrapper = styled.div`
  background-color: #202024;
  border: 1px solid #29292e;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: transform 0.2s ease, border-color 0.2s ease;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-5px);
    border-color: #ff5722;
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const CardContent = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-grow: 1;
`;

const CardTitle = styled.h3`
  color: #ffffff;
  font-size: 18px;
  margin: 0;
`;

const CardDescription = styled.p`
  color: #a8a8b3;
  font-size: 14px;
  line-height: 1.5;
  margin: 0;
  flex-grow: 1;
`;

const CardButton = styled.button`
  background-color: #ff5722;
  color: #ffffff;
  border: none;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: bold;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
  align-self: flex-start;
  margin-top: 10px;

  &:hover {
    background-color: #e64a19;
  }
`;

// Головний компонент картки, який використовує створені styled-components
function Card({ title, description, imageUrl }) {
  return (
    <CardWrapper>
      <CardImage src={imageUrl} alt={title} />
      <CardContent>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <CardButton>Дізнатися більше</CardButton>
      </CardContent>
    </CardWrapper>
  );
}

export default Card;