import { useNavigate } from "react-router-dom";
import * as S from "./styles";

import logo from "../../assets/logo.png";

import { open } from "../../store/reducers/cart";
import { useDispatch, useSelector } from "react-redux";
import type { RootReducer } from "../../store";

const Header = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state: RootReducer) => state.cart);
  const navigate = useNavigate();

  const openCart = () => {
    dispatch(open());
  };

  return (
    <S.HeaderContainer>
      <S.HeaderContent>
        <S.Restaurantes>Restaurantes</S.Restaurantes>
        <S.Logo src={logo} alt="eFood" onClick={() => navigate("/")} />
        <S.CartButton onClick={openCart}>
          {items.length} produto(s) no carrinho
        </S.CartButton>
      </S.HeaderContent>
    </S.HeaderContainer>
  );
};

export default Header;
