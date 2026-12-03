import * as S from "./styles";

import fechar from "../../assets/fechar.png";
import { useDispatch } from "react-redux";
import { add, open } from "../../store/reducers/cart";

interface ModalProps {
  id: number;
  restauranteId: number;
  imagem: string;
  titulo: string;
  descricao: string;
  porcao: string;
  preco: number;
  aoFechar: () => void;
}

const ModalProduto = ({
  id,
  restauranteId,
  imagem,
  titulo,
  descricao,
  porcao,
  preco,
  aoFechar,
}: ModalProps) => {
  const dispatch = useDispatch();

  const addToCart = () => {
    dispatch(
      add({
        id: id,
        restauranteId: restauranteId,
        nome: titulo,
        foto: imagem,
        descricao: descricao,
        preco: preco,
        porcao: porcao,
      }),
    );
    aoFechar();
    dispatch(open());
  };

  return (
    <S.FundoModal onClick={aoFechar}>
      <S.ModalContainer onClick={(evento) => evento.stopPropagation()}>
        <S.FecharModal onClick={aoFechar} aria-label="Fechar modal">
          <S.ImagemFechar src={fechar} alt="" />
        </S.FecharModal>

        <S.ImagemModal src={imagem} alt={titulo} />

        <S.ConteudoModal>
          <S.TituloModal>{titulo}</S.TituloModal>
          <S.DescricaoModal>{descricao}</S.DescricaoModal>
          <S.PorcaoModal>{porcao}</S.PorcaoModal>
          <S.BotaoModal onClick={addToCart}>
            Adicionar ao carrinho - R$ {preco.toFixed(2).replace(".", ",")}
          </S.BotaoModal>
        </S.ConteudoModal>
      </S.ModalContainer>
    </S.FundoModal>
  );
};

export default ModalProduto;
