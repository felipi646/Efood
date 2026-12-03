import { useState } from "react";
import * as S from "./styles";

import ModalProduto from "../Modal";

interface MenuItemProps {
  id: number;
  restauranteId: number;
  imagem: string;
  titulo: string;
  descricao: string;
  descricaoModal: string;
  porcao: string;
  preco: number;
}

const MenuItem = ({
  id,
  restauranteId,
  imagem,
  titulo,
  descricao,
  descricaoModal,
  porcao,
  preco,
}: MenuItemProps) => {
  const [modalAberta, setModalAberta] = useState(false);

  return (
    <>
      <S.Card>
        <S.Imagem src={imagem} alt={titulo} />
        <S.Titulo>{titulo}</S.Titulo>
        <S.Descricao>{descricao}</S.Descricao>
        <S.Botao onClick={() => setModalAberta(true)}>Mais detalhes</S.Botao>
      </S.Card>
      {modalAberta && (
        <ModalProduto
          id={id}
          restauranteId={restauranteId}
          imagem={imagem}
          titulo={titulo}
          descricao={descricaoModal}
          porcao={porcao}
          preco={preco}
          aoFechar={() => setModalAberta(false)}
        />
      )}
    </>
  );
};

export default MenuItem;
