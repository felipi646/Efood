import logo from "../../assets/logo.png";
import * as S from "./styles";

const Banner = () => {
  return (
    <S.BannerContainer>
      <S.Logo src={logo} alt="eFood" />

      <S.Titulo>
        Viva experiências gastronômicas
        <br />
        no conforto da sua casa
      </S.Titulo>
    </S.BannerContainer>
  );
};

export default Banner;
