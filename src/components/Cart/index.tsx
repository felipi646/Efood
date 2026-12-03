import * as S from "./styles";

import lixo from "../../assets/lixo.png";
import { useDispatch, useSelector } from "react-redux";
import type { RootReducer } from "../../store";
import { close, remove } from "../../store/reducers/cart";
import { useState } from "react";

import Checkout from "../Checkout";

const Cart = () => {
  const { isOpen, items } = useSelector((state: RootReducer) => state.cart);

  const dispatch = useDispatch();

  const [checkoutAberto, setCheckoutAberto] = useState(false);

  const closeCart = () => {
    dispatch(close());
    setCheckoutAberto(false);
  };

  const getTotalPrice = () => {
    return items.reduce((acumulador, valorAtual) => {
      return acumulador + valorAtual.preco!;
    }, 0);
  };

  const removeItem = (id: number) => {
    dispatch(remove(id));
  };

  return (
    <>
      <S.CartContainer className={isOpen ? "is-open" : ""}>
        <S.Overlay onClick={closeCart} />
        <S.Sidebar>
          {items.length > 0 ? (
            <>
              <S.CartList>
                {items.map((item) => (
                  <S.CartItem key={item.id}>
                    <S.ImagemPrato src={item.foto} alt="Nome do prato" />
                    <S.NomePrato>{item.nome}</S.NomePrato>
                    <S.Lixo
                      src={lixo}
                      alt="Remover produto"
                      onClick={() => removeItem(item.id)}
                    />
                    <S.PrecoPrato>
                      R$ {item.preco.toFixed(2).replace(".", ",")}
                    </S.PrecoPrato>
                  </S.CartItem>
                ))}
              </S.CartList>
              <S.Total>
                <span>Valor total</span>
                <span>R$ {getTotalPrice().toFixed(2).replace(".", ",")}</span>
              </S.Total>
              <S.BotaoCompra
                disabled={items.length === 0}
                type="button"
                onClick={() => setCheckoutAberto(true)}
              >
                Continuar com a entrega
              </S.BotaoCompra>
            </>
          ) : (
            <p className="empty-text">
              O carrinho está vazio, adicione pelo menos um item para continuar
              com a compra
            </p>
          )}
        </S.Sidebar>
      </S.CartContainer>

      {isOpen && checkoutAberto && (
        <Checkout onBack={() => setCheckoutAberto(false)} />
      )}
    </>
  );
};

export default Cart;
