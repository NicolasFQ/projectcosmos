import Container from "@/components/Container";
import Link from "next/link";

export default function Home() {
  return (
    <Container>
      <div className="py-20 grid gap-10 lg:grid-cols-2 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold">Explore o cosmos.</h1>
          <p className="opacity-90">
            Construa seu catálogo pessoal de planetas, estrelas e galáxias.
          </p>
          <div className="flex gap-4">
            <Link href="/objects" className="bg-black text-white px-5 py-2 rounded">
              Ver catálogo
            </Link>
            <Link href="/about" className="border border-white/20 px-5 py-2 rounded">
              Saiba mais
            </Link>
          </div>
        </div>
        {/* Removed tecnologia card for simplicity */}
      </div>
    </Container>
  );
}
