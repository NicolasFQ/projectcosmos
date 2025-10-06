import Container from "@/components/Container";
import Card from "@/components/Card";

export const metadata = {
  title: "Sobre · Catálogo Cósmico",
  description: "Contexto sobre o projeto e o cosmos.",
};

export default function AboutPage() {
  return (
    <Container>
      <div className="py-10 space-y-6">
        <h1 className="text-3xl font-bold">Sobre</h1>
        <Card className="p-6 space-y-4">
          <p className="opacity-90">
          O Catálogo Cósmico é uma plataforma digital dedicada à exploração e visualização de objetos celestes. Aqui, você encontrará um acervo organizado de corpos astronômicos, como estrelas, planetas, galáxias, nebulosas, cometas e muito mais. Cada item do catálogo contém informações detalhadas, como localização no céu, classificação, características físicas e dados científicos atualizados.
          </p>
          <p className="opacity-80">
          O objetivo do site é tornar o conhecimento astronômico acessível a todos os públicos — desde estudantes e educadores até entusiastas da astronomia. Navegue pelo universo, conheça seus elementos e aprofunde-se nos mistérios do cosmos por meio de uma interface clara, interativa e informativa.
          </p>
          <p className="opacity-80">
            Dica: Use entradas reais como “Proxima Centauri”, “Galáxia de Andrômeda”
            ou “Nebulosa de Órion”, com distâncias em anos-luz.
          </p>
        </Card>
      </div>
    </Container>
  );
}

