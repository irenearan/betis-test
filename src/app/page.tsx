import { ScrollContainer } from "@/components/ScrollContainer";
import { StorySection } from "@/components/StorySection";
import { RevealText } from "@/bits/RevealText";

export default function Home() {
  return (
    <ScrollContainer>
      <StorySection id="origen">
        <h2 className="text-4xl font-semibold mb-6">
          <RevealText>Una identidad que trasciende el fútbol</RevealText>
        </h2>
        <p className="text-lg leading-relaxed">
          Historia del Club, valores, conexión con la ciudad y la afición.
        </p>
      </StorySection>

      <StorySection id="evolucion" title="La necesidad de evolucionar">
        Por qué el nuevo estadio es un paso natural y estratégico para el Betis.
      </StorySection>

      <StorySection id="vision">
        <h2 className="text-4xl font-semibold mb-6">
          <RevealText>Una nueva visión de estadio</RevealText>
        </h2>
        El estadio como símbolo de ambición, legado y futuro más allá del
        fútbol.
      </StorySection>

      <StorySection id="proyecto" title="El estadio como motor de ciudad">
        Arquitectura, concepto, integración urbana y relación con la ciudad.
      </StorySection>

      <StorySection id="usos" title="Construir el futuro del Betis">
        Matchday, eventos, hospitality, negocio e impacto económico.
      </StorySection>
    </ScrollContainer>
  );
}
