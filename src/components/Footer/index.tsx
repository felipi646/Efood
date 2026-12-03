import logo from "../../assets/logo.png";
import redesSociais from "../../assets/redes-sociais.png";
import * as S from "./styles.ts";

const Footer = () => {
  return (
    <S.FooterContainer>
      <S.Logo src={logo} alt="Efood" />
      <S.RedesSociais src={redesSociais} alt="Redes sociais" />
      <S.Texto>
        A efood é uma plataforma para divulgação de estabelecimentos, a
        responsabilidade pela entrega, qualidade dos produtos é toda do
        estabelecimento contratado.
      </S.Texto>
    </S.FooterContainer>
  );
};

export default Footer;
