import * as S from "./styles";

import { useState, type FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootReducer } from "../../store";
import { useCheckoutMutation } from "../../services/api";
import { clear } from "../../store/reducers/cart";
import { useNavigate } from "react-router-dom";
import { InputMask } from "@react-input/mask";

type Props = {
  onBack: () => void;
};

const Checkout = ({ onBack }: Props) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const concluirPedido = () => {
    dispatch(clear());
    navigate("/");
  };

  const [etapa, setEtapa] = useState<"entrega" | "pagamento" | "confirmacao">(
    "entrega",
  );

  const [orderId, setOrderId] = useState("");

  const [dadosEntrega, setDadosEntrega] = useState({
    receiver: "",
    description: "",
    city: "",
    zipCode: "",
    number: "",
    complement: "",
  });

  const { items } = useSelector((state: RootReducer) => state.cart);

  const [checkout, { isLoading, isError }] = useCheckoutMutation();

  const totalPrice = items.reduce((total, item) => {
    return total + item.preco;
  }, 0);

  const [erroCep, setErroCep] = useState("");
  const [erroNumero, setErroNumero] = useState("");
  const [erroCartao, setErroCartao] = useState("");
  const [erroCvv, setErroCvv] = useState("");
  const [erroMes, setErroMes] = useState("");
  const [erroAno, setErroAno] = useState("");

  const continuarPagamento = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formulario = new FormData(e.currentTarget);

    setErroNumero("");
    setErroCep("");

    let temErro = false;

    const cep = String(formulario.get("zipCode") ?? "").replace(/\D/g, "");

    if (cep.length !== 8) {
      setErroCep("Digite um CEP válido com 8 números");
      temErro = true;
    }

    const numero = String(formulario.get("number") ?? "").replace(/\D/g, "");

    if (numero.length === 0 || Number(numero) === 0) {
      setErroNumero("Informe o número do endereço.");
      temErro = true;
    }

    if (temErro) {
      return;
    }

    setDadosEntrega({
      receiver: formulario.get("receiver") as string,
      description: formulario.get("description") as string,
      city: formulario.get("city") as string,
      zipCode: formulario.get("zipCode") as string,
      number: formulario.get("number") as string,
      complement: formulario.get("complement") as string,
    });

    setEtapa("pagamento");
  };

  const finalizarPagamento = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formulario = new FormData(e.currentTarget);

    setErroCartao("");

    const numeroCartao = String(formulario.get("cardNumber") ?? "").replace(
      /\D/g,
      "",
    );

    if (numeroCartao.length !== 16) {
      setErroCartao("Digite um número de cartão válido com 16 dígitos.");
      return;
    }

    setErroCvv("");

    const cvv = String(formulario.get("cvv") ?? "").replace(/\D/g, "");

    if (cvv.length !== 3) {
      setErroCvv("Digite um CVV válido com 3 dígitos.");
      return;
    }

    setErroMes("");

    const mes = Number(formulario.get("month"));

    if (!mes || mes < 1 || mes > 12) {
      setErroMes("Digite um mês válido, entre 01 e 12.");
      return;
    }

    setErroAno("");

    const ano = Number(formulario.get("year"));

    if (!ano || ano < 26) {
      setErroAno("Digite um ano de vencimento válido, a partir de 26.");
      return;
    }

    const payload = {
      products: items.map((item) => ({
        id: item.id,
        price: item.preco,
      })),
      delivery: {
        receiver: dadosEntrega.receiver,
        address: {
          description: dadosEntrega.description,
          city: dadosEntrega.city,
          zipCode: dadosEntrega.zipCode,
          number: Number(dadosEntrega.number),
          complement: dadosEntrega.complement,
        },
      },
      payment: {
        card: {
          name: formulario.get("cardName") as string,
          number: formulario.get("cardNumber") as string,
          code: Number(formulario.get("cvv")),
          expires: {
            month: Number(formulario.get("month")),
            year: Number(formulario.get("year")),
          },
        },
      },
    };

    try {
      const resposta = await checkout(payload).unwrap();

      setOrderId(String(resposta.orderId ?? resposta.id ?? "—"));
      setEtapa("confirmacao");
    } catch (erro) {
      console.error("Erro ao finalizar pedido:", erro);
    }
  };

  return (
    <S.CheckoutContainer>
      {etapa === "entrega" && (
        <S.FormEntrega onSubmit={continuarPagamento}>
          <h3>Entrega</h3>

          <label htmlFor="receiver">Quem irá receber</label>
          <input type="text" id="receiver" name="receiver" required />

          <label htmlFor="address">Endereço</label>
          <input type="text" id="address" name="description" required />

          <label htmlFor="city">Cidade</label>
          <input type="text" id="city" name="city" required />

          <div>
            <div>
              <label htmlFor="zipCode">CEP</label>
              <InputMask
                type="text"
                id="zipCode"
                name="zipCode"
                mask="_____-___"
                replacement={{ _: /\d/ }}
              />
              {erroCep && <span className="erro">{erroCep}</span>}
            </div>

            <div>
              <label htmlFor="number">Número</label>
              <InputMask
                type="text"
                id="number"
                name="number"
                mask="___"
                replacement={{ _: /\d/ }}
              />
              {erroNumero && <span className="erro">{erroNumero}</span>}
            </div>
          </div>

          <label htmlFor="complement">Complemento (opcional)</label>
          <input id="complement" type="text" name="complement" />

          <button type="submit">Continuar com o pagamento</button>

          <button type="button" onClick={onBack}>
            Voltar para o carrinho
          </button>
        </S.FormEntrega>
      )}

      {etapa === "pagamento" && (
        <S.FormEntrega onSubmit={finalizarPagamento}>
          <h3>
            Pagamento - Valor a pagar R${" "}
            {totalPrice.toFixed(2).replace(".", ",")}
          </h3>

          <label htmlFor="cardName">Nome do cartão</label>
          <input type="text" id="cardName" name="cardName" required />

          <div className="campos-lado cartao">
            <div className="campo-numero">
              <label htmlFor="cardNumber">Número do cartão</label>
              <InputMask
                type="text"
                id="cardNumber"
                mask="____ ____ ____ ____"
                replacement={{ _: /\d/ }}
                name="cardNumber"
              />
              {erroCartao && <span className="erro">{erroCartao}</span>}
            </div>

            <div className="campo-cvv">
              <label htmlFor="cvv">CVV</label>
              <InputMask
                type="text"
                id="cvv"
                name="cvv"
                mask="___"
                replacement={{ _: /\d/ }}
              />
              {erroCvv && <span className="erro">{erroCvv}</span>}
            </div>
          </div>

          <div className="campos-lado">
            <div>
              <label htmlFor="month">Mês de vencimento</label>
              <InputMask
                type="text"
                id="month"
                name="month"
                mask="__"
                replacement={{ _: /\d/ }}
              />
              {erroMes && <span className="erro">{erroMes}</span>}
            </div>

            <div>
              <label htmlFor="year">Ano de vencimento</label>
              <InputMask
                type="text"
                id="year"
                name="year"
                mask="__"
                replacement={{ _: /\d/ }}
              />
              {erroAno && <span className="erro">{erroAno}</span>}
            </div>
          </div>

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Finalizando..." : "Finalizar pagamento"}
          </button>

          <button type="button" onClick={() => setEtapa("entrega")}>
            Voltar para a edição de endereço
          </button>

          {isError && (
            <p>Não foi possível finalizar o pedido. Tente novamente.</p>
          )}
        </S.FormEntrega>
      )}

      {etapa === "confirmacao" && (
        <S.FormEntrega>
          <h3>Pedido realizado - {orderId}</h3>

          <p>
            Estamos felizes em informar que seu pedido já está
            <br />
            em processo de preparação e, em breve, será entregue.
            <br />
            no endereço fornecido
          </p>

          <p>
            Gostaríamos de ressaltar que nossos entregadores
            <br />
            não estão autorizados a realizar cobranças extras.
          </p>

          <p>
            Lembre-se da importância de higienizar as mãos após
            <br />
            o recebimento do pedido, garantindo assim sua
            <br />
            segurança e bem-estar durante a refeição.
          </p>

          <p>
            Esperamos que desfrute de uma deliciosa e agradável
            <br />
            experiência gastronômica. Bom apetite!
          </p>

          <button type="button" onClick={concluirPedido}>
            Concluir
          </button>
        </S.FormEntrega>
      )}
    </S.CheckoutContainer>
  );
};

export default Checkout;
