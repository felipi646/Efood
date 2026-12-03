import Product from "../Product";
import * as S from "./styles";

interface Restaurante {
  id: number;
  titulo: string;
  destacado: boolean;
  tipo: string;
  avaliacao: number;
  descricao: string;
  capa: string;
}

interface ProductsListProps {
  restaurantes: Restaurante[];
}

const ProductsList = ({ restaurantes }: ProductsListProps) => {
  return (
    <S.Container>
      <S.Lista>
        {restaurantes.map((restaurante) => (
          <Product
            key={restaurante.id}
            id={restaurante.id}
            imagem={restaurante.capa}
            titulo={restaurante.titulo}
            nota={restaurante.avaliacao}
            descricao={restaurante.descricao}
            categoria={restaurante.tipo}
            destaque={restaurante.destacado}
          />
        ))}
      </S.Lista>
    </S.Container>
  );
};

export default ProductsList;
