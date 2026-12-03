import { useNavigate } from "react-router-dom";

import * as S from "./styles";

interface ProductProps {
  id: number;
  imagem: string;
  titulo: string;
  nota: number;
  descricao: string;
  categoria: string;
  destaque?: boolean;
}

const Product = ({
  id,
  imagem,
  titulo,
  nota,
  descricao,
  categoria,
  destaque,
}: ProductProps) => {
  const navigate = useNavigate();
  const getDescricao = (descricao: string) => {
    if (descricao.length > 272) {
      return descricao.slice(0, 250) + "...";
    }
    return descricao;
  };

  return (
    <S.Card>
      <S.Imagem src={imagem} alt={titulo} />
      <S.Categorias>
        {destaque && <S.Categoria>Destaque da semana</S.Categoria>}
        <S.Categoria>{categoria}</S.Categoria>
      </S.Categorias>

      <S.Conteudo>
        <S.Cabecalho>
          <S.Titulo>{titulo}</S.Titulo>
          <S.Nota>{nota}⭐</S.Nota>
        </S.Cabecalho>

        <S.Descricao>{getDescricao(descricao)}</S.Descricao>

        <S.Botao onClick={() => navigate(`/restaurante/${id}`)}>
          Saiba mais
        </S.Botao>
      </S.Conteudo>
    </S.Card>
  );
};

export default Product;
