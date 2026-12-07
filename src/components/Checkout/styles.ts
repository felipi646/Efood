import styled from "styled-components";

export const CheckoutContainer = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  width: 360px;
  height: 100vh;
  padding: 32px 8px;
  background-color: #e66767;
  z-index: 9999;
  box-sizing: border-box;
  color: white;
`;

export const FormEntrega = styled.form`
  width: 345px;
  height: 347px;
  margin-top: 0;
  color: #ffebd9;

  .erro {
    color: #fff;
    font-size: 12px;
    margin-top: 4px;
  }

  p {
    font-size: 14px;
    line-height: 22px;
    margin: 0 0 22px;
  }

  h3 {
    font-size: 17px;
    font-weight: 700;
    margin: 0 0 15px;
  }

  label {
    display: block;
    font-size: 14px;
    font-weight: 700;
    line-height: 17px;
    margin-bottom: 8px;
  }

  input {
    display: block;
    width: 100%;
    height: 32px;
    border: none;
    padding: 8px;
    box-sizing: border-box;
    margin: 0 0 14px;
    background-color: #ffebd9;
  }

  > div {
    display: flex;
    gap: 34px;
  }

  > div > div:first-child {
    width: 155px;
  }

  > div > div:last-child {
    width: 155px;
  }

  input:last-of-type {
    margin-bottom: 15px;
  }

  > div input {
    margin-bottom: 0;
  }

  button {
    display: block;
    width: 100%;
    height: 24px;
    border: none;
    margin-top: 8px;
    cursor: pointer;
    background-color: #ffebd9;
    color: #e66767;
    font-weight: 700;
  }

  .campos-lado {
    display: flex;
    gap: 26px;
  }

  .campos-lado > div {
    flex: 1;
    min-width: 0;
  }

  .campos-lado input {
    width: 100%;
    margin-bottom: 14px;
  }

  .campos-lado.cartao {
    display: grid;
    grid-template-columns: 228px 87px;
    column-gap: 30px;
    align-items: start;
  }

  .campos-lado.cartao .campo-numero {
    width: 228px;
    min-width: 228px;
  }

  .campos-lado.cartao .campo-numero input {
    width: 228px;
    height: 32px;
    box-sizing: border-box;
  }

  .campos-lado.cartao .campo-cvv {
    width: 87px;
    min-width: 87px;
  }

  .campos-lado.cartao .campo-cvv input {
    width: 87px;
    height: 32px;
    box-sizing: border-box;
  }
`;
